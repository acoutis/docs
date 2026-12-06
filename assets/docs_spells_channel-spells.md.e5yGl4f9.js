import{_ as a,o as n,c as i,a2 as l}from"./chunks/framework.CFk7yiBY.js";const o=JSON.parse('{"title":"Channel Spell Data","description":"","frontmatter":{},"headers":[],"relativePath":"docs/spells/channel-spells.md","filePath":"docs/spells/channel-spells.md"}'),p={name:"docs/spells/channel-spells.md"};function e(t,s,h,k,c,d){return n(),i("div",null,[...s[0]||(s[0]=[l(`<h1 id="channel-spell-data" tabindex="-1">Channel Spell Data <a class="header-anchor" href="#channel-spell-data" aria-label="Permalink to &quot;Channel Spell Data&quot;">​</a></h1><p>Compact reference for <code>channel_spell_data</code> and <code>channel_active_spell</code> from <code>reference_sdk/include.h</code>. See <a href="/docs/docs/interfaces/spell-managers.html#channel-spell-manager-interface"><code>channel_spell_manager_interface</code></a> to query active channeled spells or build context menus.</p><h2 id="channel-spell-data-1" tabindex="-1"><code>channel_spell_data</code> <a class="header-anchor" href="#channel-spell-data-1" aria-label="Permalink to &quot;\`channel_spell_data\`&quot;">​</a></h2><div class="language-cpp vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">cpp</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> channel_spell_data</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">public:</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    std</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">optional</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">uint32_t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&gt; </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">get_character</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // sdbm32ci (use object_hash(...))</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    spell_slot_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_slot</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    channel_spell_type_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    channel_spell_danger_level_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_default_danger_level</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    channel_spell_flag_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_flags</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    uint32_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_identifier_name</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // e.g. spell_hash(&quot;AkshanR&quot;)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> std</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">string</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">&amp;</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_display_name</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // e.g. &quot;R - Comeuppance&quot;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">};</span></span></code></pre></div><details class="details custom-block"><summary>All Channel Spell Identifier Names</summary><p>Pass any of these strings to <code>spell_hash(...)</code>:</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>AkshanR</span></span>
<span class="line"><span>AurelionSolQ</span></span>
<span class="line"><span>BriarE</span></span>
<span class="line"><span>CaitlynR</span></span>
<span class="line"><span>FiddlesticksW</span></span>
<span class="line"><span>FiddlesticksR</span></span>
<span class="line"><span>GalioW</span></span>
<span class="line"><span>GalioR</span></span>
<span class="line"><span>GragasW</span></span>
<span class="line"><span>IreliaW</span></span>
<span class="line"><span>JannaR</span></span>
<span class="line"><span>JhinR</span></span>
<span class="line"><span>KarthusR</span></span>
<span class="line"><span>KatarinaR</span></span>
<span class="line"><span>LucianR</span></span>
<span class="line"><span>MalzaharR</span></span>
<span class="line"><span>MasterYiW</span></span>
<span class="line"><span>MissFortuneR</span></span>
<span class="line"><span>NaafiriR</span></span>
<span class="line"><span>NunuR</span></span>
<span class="line"><span>PantheonR</span></span>
<span class="line"><span>PoppyR</span></span>
<span class="line"><span>PykeQ</span></span>
<span class="line"><span>QuinnR</span></span>
<span class="line"><span>ShenR</span></span>
<span class="line"><span>TahmKenchW</span></span>
<span class="line"><span>TaliyahR</span></span>
<span class="line"><span>TwistedFateR</span></span>
<span class="line"><span>VelkozR</span></span>
<span class="line"><span>WarwickR</span></span>
<span class="line"><span>XerathR</span></span></code></pre></div></details><hr><h2 id="channel-active-spell" tabindex="-1"><code>channel_active_spell</code> <a class="header-anchor" href="#channel-active-spell" aria-label="Permalink to &quot;\`channel_active_spell\`&quot;">​</a></h2><div class="language-cpp vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">cpp</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> channel_active_spell</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">public:</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    game_object</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_source</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // never nullptr</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> channel_spell_data</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_data</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // never nullptr</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    float</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_remaining_time</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">};</span></span></code></pre></div>`,8)])])}const g=a(p,[["render",e]]);export{o as __pageData,g as default};
