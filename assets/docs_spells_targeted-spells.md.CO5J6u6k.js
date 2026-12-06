import{_ as a,o as n,c as p,a2 as i}from"./chunks/framework.CFk7yiBY.js";const g=JSON.parse('{"title":"Targeted Spell Data","description":"","frontmatter":{},"headers":[],"relativePath":"docs/spells/targeted-spells.md","filePath":"docs/spells/targeted-spells.md"}'),l={name:"docs/spells/targeted-spells.md"};function e(t,s,h,c,k,r){return n(),p("div",null,[...s[0]||(s[0]=[i(`<h1 id="targeted-spell-data" tabindex="-1">Targeted Spell Data <a class="header-anchor" href="#targeted-spell-data" aria-label="Permalink to &quot;Targeted Spell Data&quot;">​</a></h1><p>Compact reference for <code>targeted_spell_data</code> and <code>targeted_active_spell</code> from <code>reference_sdk/include.h</code>. See <a href="/docs/docs/interfaces/spell-managers.html#targeted-spell-manager-interface"><code>targeted_spell_manager_interface</code></a> to query active targeted spells or build context menus.</p><h2 id="targeted-spell-data-1" tabindex="-1"><code>targeted_spell_data</code> <a class="header-anchor" href="#targeted-spell-data-1" aria-label="Permalink to &quot;\`targeted_spell_data\`&quot;">​</a></h2><div class="language-cpp vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">cpp</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> targeted_spell_data</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">public:</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    std</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">optional</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&lt;</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">uint32_t</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">&gt; </span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">get_character</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // sdbm32ci (use object_hash(...))</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    spell_slot_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_slot</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    targeted_spell_flag_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_flags</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    targeted_spell_cc_flag_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_cc_flags</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    targeted_spell_danger_level_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_danger_level</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    float</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_base_cc_duration</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    targeted_spell_damage_type_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_damage_type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    uint32_t</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_identifier_name</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // e.g. spell_hash(&quot;AatroxW2&quot;)</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> std</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">string</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">&amp;</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_display_name</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // e.g. &quot;W2 - Infernal Chains&quot;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">};</span></span></code></pre></div><details class="details custom-block"><summary>All Targeted Spell Identifier Names</summary><p>Pass any of these strings to <code>spell_hash(...)</code>:</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>AatroxW2</span></span>
<span class="line"><span>AkaliE2</span></span>
<span class="line"><span>AkaliR1</span></span>
<span class="line"><span>AkaliR2</span></span>
<span class="line"><span>AlistarW</span></span>
<span class="line"><span>AlistarE</span></span>
<span class="line"><span>AniviaERegular</span></span>
<span class="line"><span>AniviaEIced</span></span>
<span class="line"><span>AnnieQRegular</span></span>
<span class="line"><span>AnnieQStun</span></span>
<span class="line"><span>ApheliosQ</span></span>
<span class="line"><span>BlitzcrankE</span></span>
<span class="line"><span>BrandP</span></span>
<span class="line"><span>BrandE</span></span>
<span class="line"><span>BrandR</span></span>
<span class="line"><span>BrandRBounce</span></span>
<span class="line"><span>BraumP</span></span>
<span class="line"><span>BriarQ</span></span>
<span class="line"><span>CaitlynR</span></span>
<span class="line"><span>CamilleQ2</span></span>
<span class="line"><span>CamilleR</span></span>
<span class="line"><span>CassiopeiaE</span></span>
<span class="line"><span>ChogathR</span></span>
<span class="line"><span>DariusW</span></span>
<span class="line"><span>DariusR</span></span>
<span class="line"><span>DianaE</span></span>
<span class="line"><span>EkkoE</span></span>
<span class="line"><span>EliseHumanQ</span></span>
<span class="line"><span>EliseSpiderQ</span></span>
<span class="line"><span>EvelynnE</span></span>
<span class="line"><span>EvelynnE2</span></span>
<span class="line"><span>FiddlesticksQ</span></span>
<span class="line"><span>FioraE1</span></span>
<span class="line"><span>FioraE2</span></span>
<span class="line"><span>FizzQ</span></span>
<span class="line"><span>FizzW</span></span>
<span class="line"><span>FizzR</span></span>
<span class="line"><span>GalioP</span></span>
<span class="line"><span>GangplankQ</span></span>
<span class="line"><span>GarenQ</span></span>
<span class="line"><span>GarenR</span></span>
<span class="line"><span>GragasW</span></span>
<span class="line"><span>HecarimE</span></span>
<span class="line"><span>IllaoiW</span></span>
<span class="line"><span>IreliaQ</span></span>
<span class="line"><span>JannaW</span></span>
<span class="line"><span>JarvanIVR</span></span>
<span class="line"><span>JaxQ</span></span>
<span class="line"><span>JaxW</span></span>
<span class="line"><span>JayceQ</span></span>
<span class="line"><span>JayceE</span></span>
<span class="line"><span>JhinQ</span></span>
<span class="line"><span>JhinQBounce</span></span>
<span class="line"><span>KarmaW</span></span>
<span class="line"><span>KarthusR</span></span>
<span class="line"><span>KassadinQ</span></span>
<span class="line"><span>KassadinW</span></span>
<span class="line"><span>KatarinaQ</span></span>
<span class="line"><span>KaynR</span></span>
<span class="line"><span>KhazixQRegular</span></span>
<span class="line"><span>KhazixQEvolved</span></span>
<span class="line"><span>KindredE</span></span>
<span class="line"><span>KindredEProc</span></span>
<span class="line"><span>LeblancQ</span></span>
<span class="line"><span>LeblancE</span></span>
<span class="line"><span>LeblancRE</span></span>
<span class="line"><span>LeeSinQ2</span></span>
<span class="line"><span>LeeSinR</span></span>
<span class="line"><span>LeonaQ</span></span>
<span class="line"><span>LilliaR</span></span>
<span class="line"><span>LilliaRAsleep</span></span>
<span class="line"><span>LissandraR</span></span>
<span class="line"><span>LucianQ</span></span>
<span class="line"><span>LuluW</span></span>
<span class="line"><span>MalphiteQ</span></span>
<span class="line"><span>MalzaharE</span></span>
<span class="line"><span>MalzaharR</span></span>
<span class="line"><span>MaokaiW</span></span>
<span class="line"><span>MelR</span></span>
<span class="line"><span>MissFortuneQ</span></span>
<span class="line"><span>MissFortuneQBounce</span></span>
<span class="line"><span>MordekaiserR</span></span>
<span class="line"><span>MorganaR</span></span>
<span class="line"><span>NaafiriR</span></span>
<span class="line"><span>NamiW</span></span>
<span class="line"><span>NasusW</span></span>
<span class="line"><span>NautilusP</span></span>
<span class="line"><span>NocturneE</span></span>
<span class="line"><span>NunuQ</span></span>
<span class="line"><span>OlafE</span></span>
<span class="line"><span>OrnnP</span></span>
<span class="line"><span>PantheonW</span></span>
<span class="line"><span>PoppyE</span></span>
<span class="line"><span>QiyanaE</span></span>
<span class="line"><span>QiyanaEQIce</span></span>
<span class="line"><span>QiyanaEQRock</span></span>
<span class="line"><span>QuinnE</span></span>
<span class="line"><span>RammusE</span></span>
<span class="line"><span>RekSaiE</span></span>
<span class="line"><span>RellW</span></span>
<span class="line"><span>RenektonWRegular</span></span>
<span class="line"><span>RenektonWEmpoweredStun</span></span>
<span class="line"><span>RengarQRegular</span></span>
<span class="line"><span>RengarQEmpowered</span></span>
<span class="line"><span>RyzeWRegular</span></span>
<span class="line"><span>RyzeWRoot</span></span>
<span class="line"><span>RyzeE</span></span>
<span class="line"><span>SejuaniE</span></span>
<span class="line"><span>SennaQ</span></span>
<span class="line"><span>SettR</span></span>
<span class="line"><span>ShacoE</span></span>
<span class="line"><span>SingedE</span></span>
<span class="line"><span>SmolderQ</span></span>
<span class="line"><span>SonaQ</span></span>
<span class="line"><span>SylasW</span></span>
<span class="line"><span>SyndraR</span></span>
<span class="line"><span>TalonQMelee</span></span>
<span class="line"><span>TalonQDash</span></span>
<span class="line"><span>TeemoQ</span></span>
<span class="line"><span>TristanaE</span></span>
<span class="line"><span>TristanaR</span></span>
<span class="line"><span>TrundleQ</span></span>
<span class="line"><span>TrundleR</span></span>
<span class="line"><span>TryndamereW</span></span>
<span class="line"><span>TwistedFateWGold</span></span>
<span class="line"><span>TwistedFateWBlue</span></span>
<span class="line"><span>TwistedFateWRed</span></span>
<span class="line"><span>TwitchE</span></span>
<span class="line"><span>UdyrE</span></span>
<span class="line"><span>UrgotR</span></span>
<span class="line"><span>VayneE</span></span>
<span class="line"><span>VeigarR</span></span>
<span class="line"><span>ViE</span></span>
<span class="line"><span>ViRInstant</span></span>
<span class="line"><span>ViRDash</span></span>
<span class="line"><span>ViktorQ</span></span>
<span class="line"><span>ViktorQAttack</span></span>
<span class="line"><span>VladimirQRegular</span></span>
<span class="line"><span>VladimirQEmpowered</span></span>
<span class="line"><span>VolibearQ</span></span>
<span class="line"><span>VolibearW</span></span>
<span class="line"><span>WarwickQ</span></span>
<span class="line"><span>MonkeyKingQ</span></span>
<span class="line"><span>MonkeyKingE</span></span>
<span class="line"><span>XinZhaoQ</span></span>
<span class="line"><span>XinZhaoE</span></span>
<span class="line"><span>YorickQ</span></span>
<span class="line"><span>ZaahenQ2</span></span>
<span class="line"><span>ZacQ</span></span>
<span class="line"><span>ZedRCast</span></span>
<span class="line"><span>ZedRProc</span></span>
<span class="line"><span>ZeriP</span></span>
<span class="line"><span>ZoeE</span></span></code></pre></div></details><hr><h2 id="targeted-active-spell" tabindex="-1"><code>targeted_active_spell</code> <a class="header-anchor" href="#targeted-active-spell" aria-label="Permalink to &quot;\`targeted_active_spell\`&quot;">​</a></h2><div class="language-cpp vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">cpp</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">class</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> targeted_active_spell</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">public:</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    game_object</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_source</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // never nullptr</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    game_object</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_target</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // never nullptr</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    game_object</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_missile</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // may return nullptr</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    game_object</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_particle</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // may return nullptr</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> targeted_spell_data</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">*</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_data</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;"> // never nullptr</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    bool</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> is_enabled</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    float</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> get_time_to_hit</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">};</span></span></code></pre></div>`,8)])])}const o=a(l,[["render",e]]);export{g as __pageData,o as default};
