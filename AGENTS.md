# AGENTS.md — Outis League of Legends C++ SDK Guide

Authoritative instructions, conventions, and runtime pitfalls for AI coding agents writing scripts with the **Outis** League of Legends internal scripting C++ SDK (SDK **v1.2**).

---

## 1. First Step: Cross-Reference the Example Script

Before creating or modifying any plugin or champion script, **explicitly read and cross-reference**:
- `scripts/ezreal_example.h`
- `scripts/ezreal_example.cpp`
- The DLL entry point file (`dllmain.cpp` / main registration file)

Match their exact script structure, class/member layout, `create_callback` pattern, menu construction/destruction, `prediction_spell` initialization, and coding style.

---

## 2. Project & Build Rules

- **Toolchain**: Visual Studio 2026 with **C++** and **CLANG-CL** components (`static_assert(__clang__)` is enforced by the SDK).
- **Compiler settings**: **Never modify compiler settings** on the `Release` configuration — they are already optimal. If you need a separate build configuration, clone `Release` and modify the clone.
- **Environment**: `OS_PLUGINS` must point to the loader's `plugins` folder with a trailing backslash (`setx OS_PLUGINS "C:\<path>\plugins\\"`).
- **Converter**: `script_converter.exe` must reside in the `.dll` output directory (e.g., `ThirdPartySDKExamples\x64\Release`).
- **Menu strings**: Do **not** use `MENU_TR(...)` (does not exist in the public SDK) — use plain C-strings / `std::string` (or `g_sdk->m_global->translate_string(...)` with localization keys).

---

## 3. Plugin Registration & DLL Exports

Every plugin DLL must export:
- `g_plugin_version = MAKE_FILE_SDK_VER(file_major, file_minor, SDK_VERSION_MAJOR, SDK_VERSION_MINOR)`
  - Major mismatch → loading **fails**.
  - Minor mismatch → loading **succeeds** with an in-game warning (non-breaking SDK changes).
- `g_plugin_file_name[]` — Base output filename used by `script_converter.exe` (e.g., `"sdk_example"` → `sdk_example.os`).
- `g_plugin_menu_name[]` — Display name in the in-game **Script Manager** menu.
- `g_plugins[]` and `g_plugin_count = std::size(g_plugins)`.
- `DllMain` copying `*reinterpret_cast<sdk_interface*>(lpvReserved)` into `g_sdk_interface` when `lpvReserved != nullptr`.

Rules for `sdk_plugin` entries:
- Champion scripts **must** use `sdk_plugin_type_champion` (conditional load) with `.m_champion_hash = plugin_hash("ChampionName")`.
- Non-champion / utility scripts use `sdk_plugin_type_other` (always load) with `.m_plugin_hash`.
- Every entry **must** have a valid `.m_create_callback`.
- Scripts are loaded in their `g_plugins` registration order; **event callbacks fire in load order**.

---

## 4. `script_base` Lifecycle, Events & Caveats

### Pointer Lifetime & Nullability
- **Event arguments**: Pointers passed into `script_base` callbacks do **not** need `nullptr` checks. The **only** exception is `target_out` (in `orbwalker_override_target` / `issue_move_order`), which may be `nullptr`.
- **Transient cast pointers**: Do **not** store `spell_cast_info*` or `spell_instance_client*` from `basic_attack_cast`, `stop_cast`, `spell_cast`, or `execute_cast_frame`.
- **Object storage & deletion**: Any `game_object*` stored from a `*_create` callback **must** be removed on deletion. In `*_delete` callbacks, **only compare `game_object*` pointers** — never call methods on a deleted object. If tracking multiple object types, prefer a single `game_object_delete(game_object*)` override over multiple subtype-specific `*_delete` callbacks.

### Constructors & Destructors
- `g_sdk->m_object_manager->get_player()` is **never `nullptr` during gameplay**, but **can be `nullptr` in script constructors** (when the plugin loads alongside core).
- In script constructors, use `g_sdk->m_global` client queries (`get_local_client_id`, `get_all_client_ids`, `get_team_by_client_id`, `get_champion_name_by_client_id`, `translate_string`) to inspect champions/teams safely.
- If using turret dive checks, call `g_sdk->m_turret_dive_manager->initialize()` **in the constructor, before menu creation**.
- **Destructor order**: Always call `g_sdk->m_menu_list_manager->release_list(...)` **before** `g_sdk->m_menu->release_main_menu(...)`.

### Frame, Input & Render Callbacks
- **`window_message`**: Use **only as a last resort** (prefer `keybinding`). It is **NOT safe** to cast spells or issue movement orders here; keep logic minimal (e.g., setting a bool flag).
- **`game_pre_object_update`**: **Never use.**
- **`game_pre_update` vs `game_update`**: `game_pre_update` runs immediately before `game_update` (where the orbwalker executes). If you cast a spell in `game_pre_update` while `g_sdk->m_orbwalker->attack_ready(0.f)` is `true`, you **must** call `g_sdk->m_orbwalker->set_next_attack_attempt(...)`.
- **`update_floating_text`**: Draw floating text via `g_sdk->m_floating_text->add_text(...)` and permashow via `add_permashow(...)`. For `add_permashow`, **only `keybinding` is supported**, and `keybinding::set_permashow_name(...)` **must** be called during menu creation.
- **Draw layers**:
  - `draw_world()` — **3D functions only** (height/terrain-aware; draws below terrain/units). Use `script_base::range_drawing_menu_options::draw(...)` here.
  - `draw_background()` — Draws **below the HUD** (scoreboard, minimap, healthbars).
  - `draw_foreground()` — Draws **above everything** (required for healthbar damage drawings and minimap drawings).

### Gameplay Event Callbacks
- **`effect_emitter_create(game_object* object, effect_key_hash hash)`**: `effect_key_hash` is the skin-independent `resourceMap` effect key hash when available (e.g., `particle_hash("Syndra_BA_tar")` works across all skins despite per-skin object names), falling back to the FNV-1a 32-bit CI hash of `object->get_name()` when no effect key exists.
- **`play_animation(object, name, animation_hash)`**: Compare `animation_hash` with `fnv1a32_hash("...")`.
- **`orbwalker_override_target(game_object*& target_out)`**: `target_out` may be `nullptr` and can be written to. Check active mode via `g_sdk->m_orbwalker->get_current_mode()`.
- **`orbwalker_override_attack` / `attack_pre` / `attack_post`**: Return `false` in `orbwalker_override_attack` to block an attack; `attack_pre` / `attack_post` run before/after issuing the attack order.
- **`orbwalker_override_move(vector3f& position_out, bool& use_hold_radius_out)`**: Return `false` to block movement or modify `position_out`. Set `use_hold_radius_out = false` when doing magnet logic.
- **`issue_move_order(game_object*& target_out, vector3f& position_out)`**: Return `false` to block or modify move target/position.
- **`issue_stop_order()`**: Return `false` to cancel stop orders (useful for magnet logic).
- **`local_spell_cast(spell_slot_t slot)`**: Return `false` to block a local spell cast.
- **`evade_override_is_enabled()`**: Return `false` to disable evade (e.g., to prevent interrupting channels like Xerath R).

---

## 5. `GameObject` Hierarchy & Runtime Type Safety

`game_object` is a single C++ class exposing members for all subtypes:

```text
GameObject (game_object)
├── MissileClient (missile_client)
├── EffectEmitter (effect_emitter)
├── NeutralMinionCamp (neutral_minion_camp)
└── AttackableUnit (attackable_unit)
    ├── BarracksDampener (barracks_dampener)
    └── AIBaseClient (ai_base_client)
        ├── AIHeroClient (ai_hero_client)
        ├── AIMinionClient (ai_minion_client)
        └── AITurretClient (ai_turret_client)
```

Whenever an object's subtype is **not** already explicitly guaranteed by the callback or getter that returned it (e.g., `get_object_by_id` or `game_object_create`), check its runtime type before calling subtype-specific methods:

| Subtype | Runtime Check | Already Guaranteed When From |
| --- | --- | --- |
| `MissileClient` | `obj->is_missile()` | `missile_client_create/delete`, `missile` in `missile_hit_target` |
| `EffectEmitter` | `obj->is_effect_emitter()` | `effect_emitter_create/delete`, `particle_data::get_object()` |
| `NeutralMinionCamp` | `obj->get_class_hash() == game_object_classes::neutral_minion_camp` | `neutral_camp_manager_client_interface::get_camp_by_*` |
| `AttackableUnit` | `math::flags::has_one(obj->get_flags(), game_object_flags::attackable_unit)` | `get_attackable_units()`, any known `AIBaseClient` / `BarracksDampener` |
| `BarracksDampener` | `obj->get_class_hash() == game_object_classes::barracks_dampener` | `get_inhibitors()`, `barracks_dampener_create/delete` |
| `AIBaseClient` | `obj->is_ai_base()` | `spell_cast`, `basic_attack_cast`, `new_path`, any hero/minion/turret |
| `AIHeroClient` | `obj->is_hero()` | `get_player()`, `get_heroes()`, `ai_hero_client_create/delete` |
| `AIMinionClient` | `obj->is_minion()` | `get_minions()`, `ai_minion_client_create/delete` |
| `AITurretClient` | `obj->is_turret()` | `get_turrets()`, `ai_turret_client_create/delete`, `turret_manager::is_under()` |

### Complete `game_object` Member Ownership by Subtype

Each subtype inherits all members of its parent chain (`include.h` is flat, so use this map to know what runtime check is required before calling any `game_object` method):

- **GameObject**: `get_id`, `get_pet_master_id`, `get_is_zombie`, `get_flags`, `get_name`, `get_network_id`, `get_is_active`, `get_is_visible_on_screen`, `get_is_dead`, `get_position`, `get_class_hash`, `get_bounding_radius`, `get_team_id`, `is_local_player`, `is_ally`, `is_enemy`, `is_neutral`, `is_ai_base`, `is_structure`, `is_hero`, `is_minion`, `is_turret`, `is_missile`, `is_effect_emitter`
- **MissileClient : GameObject**: `get_missile_spell_cast_info`, `get_missile_movement`
- **EffectEmitter : GameObject**: `get_particle_emitter`, `get_particle_attachment`, `get_particle_target_attachment`, `get_particle_effect_key_hash`, `get_particle_direction`, `get_particle_size_scale`, `get_particle_fast_forward`, `get_particle_play_speed_modifier`
- **NeutralMinionCamp : GameObject**: `get_camp_id`, `get_camp_minion_network_ids`, `is_camp_aggroed`
- **AttackableUnit : GameObject**: `get_is_visible`, `get_par_current`, `get_par_max`, `get_par_enabled`, `get_par_type`, `get_par_state`, `get_sar_current`, `get_sar_max`, `get_sar_enabled`, `get_sar_type`, `get_sar_state`, `get_status_flags`, `get_pathfinding_collision_radius`, `get_health_max_penalty`, `get_health_all_shield`, `get_health_physical_shield`, `get_health_magical_shield`, `get_health_champ_specific`, `get_health_incoming_allied`, `get_health_incoming_enemy`, `get_health_incoming_damage`, `get_health_stop_Shield_fade`, `get_health`, `get_max_health`, `get_health_percent`, `get_missing_health_percent`, `get_effective_health`
- **BarracksDampener : AttackableUnit**: `get_dampener_state`, `get_dampener_kill_time`
- **AIBaseClient : AttackableUnit**: `get_action_state_flags`, `get_action_state2_flags`, `get_percent_cooldown_mod`, `get_ability_haste_mod`, `get_percent_cooldown_cap_mod`, `get_passive_cooldown_end_time`, `get_passive_cooldown_total_time`, `get_percent_damage_to_barracks_minion_mod`, `get_flat_damage_reduction_from_barracks_minion_mod`, `get_increased_move_speed_minion_mod`, `get_flat_physical_damage_mod`, `get_percent_physical_damage_mod`, `get_percent_bonus_physical_damage_mod`, `get_percent_base_physical_damage_as_flat_bonus_mod`, `get_flat_magic_damage_mod`, `get_percent_magic_damage_mod`, `get_flat_magic_reduction`, `get_percent_magic_reduction`, `get_flat_cast_range_mod`, `get_attack_speed_mod`, `get_percent_attack_speed_mod`, `get_percent_multiplicative_attack_speed_mod`, `get_base_attack_damage`, `get_percent_healing_amount_mod`, `get_base_attack_damage_sans_percent_scale`, `get_flat_base_attack_damage_mod`, `get_percent_base_attack_damage_mod`, `get_base_ability_damage`, `get_crit_damage_multiplier`, `get_scale_skin_coef`, `get_dodge`, `get_crit`, `get_flat_base_hp_pool_mod`, `get_armor`, `get_bonus_armor`, `get_spell_block`, `get_bonus_spell_block`, `get_hp_regen_rate`, `get_base_hp_regen_rate`, `get_move_speed`, `get_move_speed_base_increase`, `get_attack_range`, `get_flat_bubble_radius_mod`, `get_percent_bubble_radius_mod`, `get_flat_armor_penetration`, `get_physical_lethality`, `get_percent_armor_penetration`, `get_percent_bonus_armor_penetration`, `get_percent_crit_bonus_armor_penetration`, `get_percent_crit_total_armor_penetration`, `get_flat_magic_penetration`, `get_magic_lethality`, `get_percent_magic_penetration`, `get_percent_bonus_magic_penetration`, `get_percent_life_steal_mod`, `get_percent_spell_vamp_mod`, `get_percent_omnivamp_mod`, `get_percent_physical_vamp`, `get_pathfinding_radius_mod`, `get_percent_cc_reduction`, `get_percent_exp_bonus`, `get_par_regen_rate`, `get_primary_ar_base_regen_rate_rep`, `get_secondary_ar_regen_rate_rep`, `get_secondary_ar_base_regen_rate_rep`, `get_flat_base_attack_speed_mod`, `get_is_bot`, `get_current_gold`, `get_total_gold`, `get_minimum_gold`, `get_facing_direction`, `get_base_character_data`, `get_character_data`, `get_skin_name`, `get_active_spell`, `get_all_buffs`, `get_path_controller`, `get_circle_icon_portrait`, `get_square_icon_portrait`, `get_attack_delay`, `get_attack_cast_delay`, `is_melee`, `is_ranged`, `is_in_wall_of_grass`, `is_targetable_by_unit`, `get_base_character_hash`, `get_base_character_name`, `get_character_hash`, `get_character_name`, `get_localization_key`, `get_base_object_tag_flags`, `get_object_tag_flags`, `get_total_base_attack_damage`, `get_total_bonus_attack_damage`, `get_total_attack_damage`, `get_total_ability_power`, `get_base_health`, `get_bonus_health`, `get_health_after_revival`, `get_base_attack_range`, `get_bonus_attack_range`, `get_effective_attack_range`, `get_attack_missile_speed`, `is_targetable_to_team`, `is_targetable`, `is_in_range`, `is_attack_immune`, `is_invulnerable`, `is_playing_animation`, `get_anim_handle`, `get_animation_speed_ratio`, `has_buff_type`, `has_buff`, `get_buff`, `iterate_buffs`, `calculate_origin`, `calculate_position_on_path`, `can_target`, `is_cc_immune`, `is_spell_shielded`, `is_casting_spell`, `get_healthbar_screen_position_and_width`
- **AIHeroClient : AIBaseClient**: `get_experience_points`, `get_experience_level`, `get_experience_spell_training_points`, `get_base_gold_given_on_death`, `get_shutdown_value`, `get_respawn_time_remaining`, `is_recalling`, `has_item`, `get_item`, `get_item_count`, `get_item_in_slot`, `iterate_items`, `has_perk`, `get_perk_stacks`, `get_ultimate_haste`, `get_summoner_haste`, `get_basic_ability_haste`, `resource_check`, `will_revive`, `draw_damage_healthbar`, `get_spell_slot_by_hash`, `get_spell`, `get_spell_level`, `get_spell_icon_index`, `get_spell_cost`, `is_spell_learned`, `get_spell_state`, `casted_slot_recently`, `casted_recently`, `get_hero_manager_data`, `push_game_options_to_server`
- **AIMinionClient : AIBaseClient**: `get_is_lane_minion`, `get_is_ward`, `get_gold_redirect_target`
- **AITurretClient : AIBaseClient**: `get_turret_position`, `get_turret_flags`, `get_turret_target_network_id`

### Critical `game_object` & Data-Class Caveats
- **`push_game_options_to_server`**: **Local player only** and must **only** be called inside `script_base::game_load`.
- **`calculate_origin()` / `calculate_position_on_path(delta)`**: Grouped under `AIBaseClient` (fall back to regular position on non-`AIBaseClient`). `calculate_origin()` predicts position in `1/30` tick + latency (use as prediction origin); `calculate_position_on_path()` is a fast naive estimate (prefer full prediction unless performance-critical).
- **Particles (`EffectEmitter`)**:
  - `get_particle_direction()` returns a **perpendicular** vector — call `.perpendicular_anticlockwise()` to get forward direction. *(By contrast, `particle_data::get_direction()` from `hero_manager_data` is already forward, and `particle_data::get_start_time()` already has `fast_forward` deducted.)*
  - True particle start time from `EffectEmitter`: `current_time - object->get_particle_fast_forward()`.
  - `get_particle_effect_key_hash()` can be `0` and should almost never be used directly; use `effect_emitter_create`'s hash parameter or `hero_manager_data`.
- **Movement / Dashing**:
  - Moving: `path_controller->get_has_navigation_path() && nav_path->get_path().size() > 1`
  - Dashing: `path_controller->get_has_navigation_path() && nav_path->get_is_dashing() && nav_path->get_path().size() > 1`
- **Buffs**:
  - `buff_instance::get_count()` and `get_stacks()` are **not the same**.
  - `buff_instance::is_active()` is already checked by `get_buff` and `iterate_buffs`.
  - Returning `true` from the `iterate_buffs` callback terminates the loop early.
- **Form-changers & Pets**:
  - Prefer `is_melee()` / `is_ranged()` (handles Jayce R, Elise R, etc.).
  - `get_gold_redirect_target()` returns a pet/summon's owner (e.g., Annie for Tibbers).
- **Spells**:
  - Always prefer `spell_cast_info::is_basic_attack()` over `get_is_basic_attack()` (on both `spell_cast_info` and `spell_data_client`).
  - Always prefer `spell_cast_info::get_target_id()` over `get_target_ids()`. `spell_cast_info::get_level()` can be `-1`.
  - On `spell_data_inst`, check `get_numerical_display_enabled()` before reading `get_numerical_display()`.
  - `casted_recently()` (and `casted_slot_recently(slot)`) indicates a **pending spell cast** — do **not** cast any other spells while `true`, as it can queue the spell on the server and cause unintended behavior.
- **Items (SDK v1.2)**:
  - Check multiple mode variants in one call using `has_item({ item_ids::..., ... })` or `get_item({ item_ids::..., ... }, &item_slot)`.
  - Convert `item_slot` to a castable slot via `spell_slots::item1 + item_slot`.
  - `item_data::get_item_id()` is normalized across game modes.
  - `inventory_slot::get_tooltip_vars()` has max 16 entries.
- **`healthbar_data`**: Returns `std::nullopt` **only** if the object has no healthbar.

---

## 6. Nullability Quick Reference

- **Always valid (never `nullptr`)**:
  - `object_manager::get_player()` *(during gameplay; may be `nullptr` in constructors)*
  - `game_object::get_missile_spell_cast_info()`
  - `game_object::get_base_character_name()`, `get_character_name()`, `get_localization_key()`
  - `path_controller_client::get_navigation_path()`
  - `spell_instance_client::get_cast_info()`
  - `particle_data::get_object()`
  - `channel_active_spell::get_source()`, `get_data()`
  - `targeted_active_spell::get_source()`, `get_target()`, `get_data()`
  - `evade_active_spell::get_caster()`
  - `orbwalker_interface::get_combo()`, `get_harass()`, `get_laneclear()`, `get_lasthit()`, `get_flee()`
- **May return `nullptr` (always check)**:
  - `game_object`: `get_missile_movement()`, `get_particle_emitter()`, `get_particle_attachment()`, `get_particle_target_attachment()`, `get_base_character_data()`, `get_character_data()`, `get_active_spell()`, `get_path_controller()`, `get_buff()`, `get_item()`, `get_hero_manager_data()` *(rare on heroes; `AIHeroClient` only)*
  - `hero_manager_data`: `get_animation()`, `get_particle()`, `get_attached_particle()`, `get_target_attached_particle()`, `get_revive_data()`, `get_stasis_data()`, `get_teleport_data()`, `get_teleport_channel_data()`
  - Data classes: `inventory_slot::get_item_data()`, `buff_instance::get_texture()`, `spell_cast_info::get_spell_data()`, `spell_data_client::get_missile_spec()`, `spell_data_inst::get_spell_data()`, `targeted_active_spell::get_missile()`, `get_particle()`, `evade_active_spell::get_parent()`, `get_missile()`
  - Interfaces: `object_manager::get_object_by_id/network_id()`, `neutral_camp_manager::get_camp_by_*()`, `turret_manager::is_under()`, `target_selector::get_selected_target()`, `target_selector::get_target()`

---

## 7. Hash Macros & Math Rules

Use the exact macro matching each API's hash algorithm:

| Macro | Algorithm | Used For |
| --- | --- | --- |
| `object_hash("...")` | SDBM 32-bit CI | `get_character_hash`, `get_base_character_hash`, `character_data::get_hash`, `channel_spell_data::get_character`, `targeted_spell_data::get_character` |
| `spell_hash("...")` | FNV-1a 32-bit CI | `spell_data_client::get_hash`, `has_spell_tag`, `channel/targeted_spell_data::get_identifier_name`, `evade_active_spell::get_identifier_hash` |
| `buff_hash("...")` | FNV-1a 32-bit CI | `has_buff`, `get_buff`, `buff_instance::get_hash` |
| `particle_hash("...")` | FNV-1a 32-bit CI | `effect_emitter_create`, `hero_manager_data::get_*particle` |
| `fnv1a32_hash("...")` | FNV-1a 32-bit CI | `play_animation`, `is_playing_animation`, `get_anim_handle`, `hero_manager_data::get_animation` |
| `evade_method_hash("...")` | FNV-1a 64-bit CS | `evade_interface::retrieve_method` |
| `menu_hash("...")` / `menu_hash_runtime(s)` | FNV-1a 64-bit CS | Menu IDs |
| `plugin_hash("...")` | FNV-1a 64-bit CI | `sdk_plugin::m_champion_hash` / `m_plugin_hash` |

### Math Pitfalls
- **`vector3f` is XZ-plane**: `length`, `distance`, `dot`, `det`, `cross`, `normalized`, `perpendicular_*`, `rotated_*`, `lerped`, and `angle_between*` operate on `(x, z)` (`y` is elevation).
- **`rotated_rad_anticlockwise` bug**: Currently passes `-angle_rad` identically to `rotated_rad_clockwise` in `math.h`. Pass `-angle` to `rotated_clockwise` if counter-clockwise rotation is required.
- Use `math::flags::has_one`, `has_none`, `has_all` for bitmask flags.

---

## 8. Subsystem Rules & Pitfalls

### Prediction (`prediction_spell`, `prediction_data`, `prediction_output`)
- Pass `player->calculate_origin()` as origin and `g_sdk->m_global->get_latency()` for `m_additional_delay` (**do NOT multiply by `0.5f`** — `get_latency()` is already one-way latency; almost never use `get_roundtrip_latency()`). Server tickrate is `1.f / 30.f`.
- **Direct `get_prediction(...)` calls**: Checking `!output || math::flags::has_one(output.m_flags, prediction_output_flags::invalid) || output.m_hitchance < min_hitchance` is **mandatory**.
- **`get_target(...)`**: Returns the first best **targetable** target (excludes revive/stasis) and stops at the first target meeting `hitchance` unless `prediction_data_flags::evaluate_all_targets` is set.
- **`get_target_ex(...)`**: Includes **invulnerable** targets (revive, stasis, etc.).
- Outputs from `get_target` / `get_target_ex` already validate `invalid` and `hitchance` — only check `if (!output)`.
- For piercing spells that need collision count for damage falloff (e.g., Varus Q), set `m_collision.m_count = 1000` and read `output.m_hero_collision_count + output.m_minion_collision_count`.

### Damage (`damage_interface`)
- Note the exact SDK method spellings: `caculate_passive_on_hit` and `caculate_passive_proc`.
- Combine `damage_result` values with `+` and compare directly against `effective_health` (`damage >= eff_health`).

### Orbwalker (`orbwalker_interface`)
- `attacked_recently()` indicates a pending outgoing auto-attack that casting a spell would cancel.
- `attack_ready(0.f, extra_attack_speed)` lets you check if gaining attack speed makes an attack immediately ready (pseudo attack reset, followed by `reset_attack()`).

### Rendering & Textures (`renderer_interface`, `r3d_texture`)
- Always pass `texture->get_native()` (not `r3d_texture*`) to `draw_*_textured` calls.
- **Do NOT cache `r3d_texture*`** unless obtained from `g_sdk->m_global->get_texture(...)`. Portrait/buff/spell textures (e.g., `object->get_circle_icon_portrait()`) **must** be retrieved every frame.

### Shop & Console
- `g_sdk->m_global->buy_item(item_id)`: Always check `can_shop()` and gold first; **do not spam**.
- `g_sdk->m_console->initialize()`: **Never call in release/production builds** distributed to users, and call **at most once** when debugging.
