#!/bin/bash

# ┌─────────────────────────────────────────────┐
# │  Component Tokens — SketchyBar               │
# │  Maps UI elements to semantic tokens          │
# └─────────────────────────────────────────────┘

source "${BASH_SOURCE[0]%/*}/semantic.sh"

# Bar
export BAR_HEIGHT=$HEIGHT_BAR

# Inter-group gap (right-side bar)
export GROUP_GAP_RIGHT=$GAP_GROUP

# Item defaults
export DEFAULT_PADDING=$PADDING_DEFAULT
export DEFAULT_ICON_PADDING=$PADDING_DEFAULT
export DEFAULT_LABEL_PADDING=$PADDING_DEFAULT

# Standalone item icon padding (headphones)
export STANDALONE_ICON_PADDING=$PADDING_RELAXED
export DESK_LABEL_PADDING=$PADDING_TIGHT
export DESK_MENU_PADDING=$PADDING_RELAXED

# System group (clock, battery, volume) — bookend pattern
export SYSTEM_ITEM_PADDING=$GAP_NONE
export SYSTEM_ICON_PADDING=$PADDING_DEFAULT
export SYSTEM_FIRST_ICON_PADDING=$PADDING_RELAXED
export SYSTEM_LAST_LABEL_PADDING=$PADDING_RELAXED

# Item background shape
export ITEM_CORNER_RADIUS=$RADIUS_DEFAULT
export ITEM_BG_HEIGHT=$HEIGHT_ITEM

# Space indicators
export SPACE_ICON_PADDING=$PADDING_RELAXED

# Spacer between groups
export SPACER_WIDTH=$GAP_DEFAULT
export SPACER_PADDING=$GAP_NONE

# Active space indicator (label shows "- AppName")
export SPACE_ACTIVE_LABEL_PADDING_LEFT=$PADDING_TIGHT
export SPACE_ACTIVE_LABEL_PADDING_RIGHT=$PADDING_RELAXED
export SPACE_BRACKET_SPACER_WIDTH=$SPACER_WIDTH

# Network group — bookend pattern (icon-only items)
export NETWORK_ITEM_PADDING=$GAP_NONE
export NETWORK_ICON_PADDING=$PADDING_DEFAULT
export NETWORK_BOOKEND_ICON_PADDING=$PADDING_RELAXED

# Communication group — item padding
export COMM_ITEM_PADDING=$GAP_NONE

# Communication group — icon padding
export COMM_ICON_PADDING=$PADDING_DEFAULT
export COMM_FIRST_ICON_PADDING=$PADDING_RELAXED

# Communication group — label padding
export COMM_LABEL_PADDING_LEFT=$PADDING_TIGHT
export COMM_LABEL_PADDING_RIGHT=$PADDING_DEFAULT
export COMM_LAST_LABEL_PADDING=$PADDING_RELAXED

# Updates group (brew, nvim) — bookend pattern
export UPDATES_ITEM_PADDING=$GAP_NONE
export UPDATES_ICON_PADDING=$PADDING_DEFAULT
export UPDATES_FIRST_ICON_PADDING=$PADDING_RELAXED
export UPDATES_LAST_ICON_PADDING=$PADDING_RELAXED
export UPDATES_LABEL_PADDING_LEFT=$PADDING_TIGHT
export UPDATES_LABEL_PADDING_RIGHT=$PADDING_DEFAULT
export UPDATES_LAST_LABEL_PADDING=$PADDING_RELAXED
