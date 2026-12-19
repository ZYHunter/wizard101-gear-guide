(() => {
  const config = window.GEAR_VOTES_CONFIG || {};
  const configured = Boolean(config.supabaseUrl && config.supabaseAnonKey);
  const listeners = new Set();
  const scoreCache = new Map();
  const scoreRequests = new Map();
  let myVotes = new Set();
  let myCheckpointVotes = new Map();
  let checkpointVoteRevision = 0;
  let checkpointScores = null;
  let client = null;
  let clientPromise = null;
  let user = null;

  const keyOf = (school, checkpoint, slot, name) =>
    [school, checkpoint, slot, String(name).toLowerCase()].join("|");
  const notify = () => listeners.forEach((listener) => listener());

  // supabase-js is only downloaded once the user votes or already has a stored session.
  const loadClient = () => {
    if (!clientPromise) {
      clientPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
        script.onload = () => resolve(window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey));
        script.onerror = () => reject(new Error("Unable to load the sign-in library"));
        document.head.append(script);
      }).then(async (created) => {
        client = created;
        client.auth.onAuthStateChange((event, session) => {
          user = session?.user || null;
          if (!user) {
            checkpointVoteRevision += 1;
            myCheckpointVotes = new Map();
          }
          if (event === "SIGNED_IN") {
            document.querySelector("dialog.vote-signin")?.close();
          }
          setTimeout(() => loadMyVotes().then(notify), 0);
        });
        const { data } = await client.auth.getSession();
        user = data.session?.user || null;
        await loadMyVotes();
        return client;
      });
      clientPromise.catch(() => {
        clientPromise = null;
      });
    }
    return clientPromise;
  };

  const loadMyVotes = async () => {
    myVotes = new Set();
    if (!user) {
      return;
    }
    const { data, error } = await client.from("gear_votes").select("school,checkpoint,slot,item_name");
    if (error) {
      console.error(error);
      return;
    }
    data.forEach((row) => myVotes.add(keyOf(row.school, row.checkpoint, row.slot, row.item_name)));
  };

  const fetchScores = (school, checkpoint) => {
    const cacheKey = `${school}|${checkpoint}`;
    if (!configured) {
      return Promise.resolve(new Map());
    }
    if (scoreCache.has(cacheKey)) {
      return Promise.resolve(scoreCache.get(cacheKey));
    }
    if (!scoreRequests.has(cacheKey)) {
      const request = fetch(`${config.supabaseUrl}/rest/v1/rpc/gear_alternative_scores`, {
        method: "POST",
        credentials: "omit",
        headers: {
          apikey: config.supabaseAnonKey,
          Authorization: `Bearer ${config.supabaseAnonKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_school: school, p_checkpoint: String(checkpoint) })
      }).then(async (response) => {
        if (!response.ok) {
          throw new Error(`Vote scores request failed (${response.status})`);
        }
        const rows = await response.json();
        const bySlot = new Map();
        rows.forEach((row) => {
          if (!bySlot.has(row.slot)) {
            bySlot.set(row.slot, []);
          }
          bySlot.get(row.slot).push({ name: row.item_name, votes: Number(row.votes) });
        });
        bySlot.forEach((entries) => entries.sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name)));
        scoreCache.set(cacheKey, bySlot);
        return bySlot;
      }).finally(() => scoreRequests.delete(cacheKey));
      scoreRequests.set(cacheKey, request);
    }
    return scoreRequests.get(cacheKey);
  };

  const getScore = (school, checkpoint, slot, name) => {
    const entries = scoreCache.get(`${school}|${checkpoint}`)?.get(slot) || [];
    return entries.find((entry) => entry.name.toLowerCase() === String(name).toLowerCase())?.votes || 0;
  };

  const adjustScore = (school, checkpoint, slot, name, delta) => {
    const cacheKey = `${school}|${checkpoint}`;
    if (!scoreCache.has(cacheKey)) {
      scoreCache.set(cacheKey, new Map());
    }
    const bySlot = scoreCache.get(cacheKey);
    const entries = bySlot.get(slot) || [];
    let entry = entries.find((candidate) => candidate.name.toLowerCase() === name.toLowerCase());
    if (!entry) {
      entry = { name, votes: 0 };
      entries.push(entry);
    }
    entry.votes = Math.max(0, entry.votes + delta);
    bySlot.set(slot, entries.filter((candidate) => candidate.votes > 0).sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name)));
  };

  const askToSignIn = (message = "") => new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className = "vote-signin";
    dialog.innerHTML = `
      <form method="dialog" class="vote-signin__form">
        <h2>Sign in or create an account</h2>
        <p class="vote-signin__note">Your account is used for gear suggestions, checkpoint votes, and account management.</p>
        <div class="vote-signin__providers"></div>
        <label>Or get an email link
          <input type="email" autocomplete="email" placeholder="you@example.com">
        </label>
        <button type="button" data-email-link>Send sign-in link</button>
        <p class="vote-signin__status" role="status"></p>
        <button type="submit" class="vote-signin__close">Close</button>
      </form>`;
    const status = dialog.querySelector(".vote-signin__status");
    status.textContent = message;
    const redirectTo = location.href.split("#")[0];
    const providers = dialog.querySelector(".vote-signin__providers");
    (config.oauthProviders || []).forEach((provider) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `Continue with ${provider[0].toUpperCase()}${provider.slice(1)}`;
      button.addEventListener("click", async () => {
        const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo } });
        if (error) {
          status.textContent = error.message;
        }
      });
      providers.append(button);
    });
    dialog.querySelector("[data-email-link]").addEventListener("click", async () => {
      const email = dialog.querySelector("input").value.trim();
      if (!email) {
        status.textContent = "Enter your email address.";
        return;
      }
      const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
      status.textContent = error ? error.message : "Check your email for the sign-in link.";
    });
    dialog.addEventListener("close", () => {
      dialog.remove();
      resolve(Boolean(user));
    });
    document.body.append(dialog);
    dialog.showModal();
  });

  const toggle = async (school, checkpoint, slot, name) => {
    if (!configured) {
      throw new Error("Voting is not configured yet");
    }
    await loadClient();
    if (!user) {
      if (!(await askToSignIn())) {
        return null;
      }
    }
    const key = keyOf(school, checkpoint, slot, name);
    const row = { school, checkpoint: String(checkpoint), slot, item_name: name };
    if (myVotes.has(key)) {
      const { error } = await client.from("gear_votes").delete().match({ ...row });
      if (error) {
        throw error;
      }
      myVotes.delete(key);
      adjustScore(school, checkpoint, slot, name, -1);
    } else {
      const { error } = await client.from("gear_votes").insert(row);
      if (error) {
        throw error;
      }
      myVotes.add(key);
      adjustScore(school, checkpoint, slot, name, 1);
    }
    notify();
    return myVotes.has(key);
  };

  const hasStoredSession = () => Object.keys(localStorage).some((key) => /^sb-.+-auth-token$/.test(key));

  const fetchCheckpointScores = async () => {
    if (!configured) throw new Error("Voting is not configured yet");
    const response = await fetch(`${config.supabaseUrl}/rest/v1/rpc/checkpoint_vote_scores`, {
      method: "POST",
      credentials: "omit",
      headers: {
        apikey: config.supabaseAnonKey,
        Authorization: `Bearer ${config.supabaseAnonKey}`,
        "Content-Type": "application/json"
      },
      body: "{}"
    });
    if (!response.ok) throw new Error(`Checkpoint vote scores request failed (${response.status})`);
    const rows = await response.json();
    checkpointScores = new Map(rows.map((row) => [row.set_id, {
      upvotes: Number(row.upvotes),
      downvotes: Number(row.downvotes)
    }]));
    notify();
    return checkpointScores;
  };

  const loadMyCheckpointVotes = async () => {
    if (!configured || (!user && !hasStoredSession())) {
      myCheckpointVotes = new Map();
      return;
    }
    await loadClient();
    if (!user) {
      myCheckpointVotes = new Map();
      return;
    }
    const revision = checkpointVoteRevision;
    const userId = user.id;
    const { data, error } = await client.from("checkpoint_votes").select("set_id,vote");
    if (error) throw error;
    if (revision !== checkpointVoteRevision || user?.id !== userId) return;
    myCheckpointVotes = new Map(data.map((row) => [row.set_id, row.vote]));
    notify();
  };

  const voteCheckpoint = async (setId, vote) => {
    if (!configured) throw new Error("Voting is not configured yet");
    if (vote !== 1 && vote !== -1) throw new Error("Invalid checkpoint vote");
    await loadClient();
    if (!user && !(await askToSignIn())) return false;
    const { error } = await client.from("checkpoint_votes")
      .upsert({ user_id: user.id, set_id: setId, vote }, { onConflict: "user_id,set_id" });
    if (error) throw error;
    checkpointVoteRevision += 1;
    myCheckpointVotes.set(setId, vote);
    notify();
    try {
      await fetchCheckpointScores();
    } catch (error) {
      throw new Error(`Vote saved, but results could not be refreshed: ${error.message}`);
    }
    return true;
  };

  const signIn = async () => {
    await loadClient();
    if (user) {
      return true;
    }
    return askToSignIn("Sign in or create an account.");
  };

  const signOut = async () => {
    await loadClient();
    await client.auth.signOut({ scope: "local" }).catch(() => {});
    user = null;
    myVotes = new Set();
    checkpointVoteRevision += 1;
    myCheckpointVotes = new Map();
    Object.keys(localStorage).forEach((key) => {
      if (/^sb-.+-auth-token$/.test(key)) {
        localStorage.removeItem(key);
      }
    });
    notify();
    return true;
  };

  const deleteAccount = async () => {
    await loadClient();
    if (!user) {
      if (!(await askToSignIn("Sign in before deleting your account."))) {
        return false;
      }
    }
    const { error } = await client.rpc("delete_own_account");
    if (error) {
      throw error;
    }
    myVotes = new Set();
    checkpointVoteRevision += 1;
    myCheckpointVotes = new Map();
    user = null;
    await client.auth.signOut({ scope: "local" }).catch(() => {});
    Object.keys(localStorage).forEach((key) => {
      if (/^sb-.+-auth-token$/.test(key)) {
        localStorage.removeItem(key);
      }
    });
    notify();
    return true;
  };

  window.GearVotes = {
    configured,
    fetchScores,
    getScore,
    getRanked: (school, checkpoint, slot) => scoreCache.get(`${school}|${checkpoint}`)?.get(slot) || [],
    hasVoted: (school, checkpoint, slot, name) => myVotes.has(keyOf(school, checkpoint, slot, name)),
    toggle,
    signIn,
    signOut,
    deleteAccount,
    isSignedIn: () => Boolean(user),
    fetchCheckpointScores,
    getCheckpointScores: () => checkpointScores,
    loadMyCheckpointVotes,
    getMyCheckpointVote: (setId) => myCheckpointVotes.get(setId) || null,
    voteCheckpoint,
    onChange: (listener) => listeners.add(listener),
    restoreSession: () => (configured && hasStoredSession() ? loadClient().then(notify) : Promise.resolve())
  };
})();
