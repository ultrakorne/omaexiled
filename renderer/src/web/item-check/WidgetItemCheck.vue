<template>
  <Widget
    :config="{ ...config, anchor }"
    move-handles="none"
    :removable="false"
    :inline-edit="false"
  >
    <template v-if="item">
      <ItemInfo :item="item" />
    </template>
  </Widget>
</template>

<script lang="ts">
import type { WidgetSpec } from "../overlay/interfaces";
import type { ItemCheckWidget } from "./widget.js";

export default {
  widget: {
    type: "item-check",
    instances: "single",
    initInstance: (): ItemCheckWidget => {
      return {
        wmId: 0,
        wmType: "item-check",
        wmTitle: "",
        wmWants: "hide",
        wmZorder: "exclusive",
        wmFlags: ["hide-on-blur", "menu::skip"],
        hotkey: "Alt + D",
        wikiKey: null,
        poedbKey: null,
        craftOfExileKey: null,
        filterBladeKey: null,
        stashSearchKey: null,
        samePricedKey: null,
        samePricedType: "both",
        maps: {
          profile: 1,
          showNewStats: false,
          selectedStats: [
            { matcher: "#% maximum Player Resistances", decision: "w--" },
            {
              matcher: "Monsters reflect #% of Physical Damage",
              decision: "d--",
            },
            {
              matcher: "Monsters reflect #% of Elemental Damage",
              decision: "d--",
            },
            { matcher: "Area contains two Unique Bosses", decision: "g--" },
          ],
        },
      };
    },
  } satisfies WidgetSpec,
};
</script>

<script setup lang="ts">
import { computed, inject, ref } from "vue";
import { MainProcess, Host } from "@/web/background/IPC";
import { parseClipboard, ParsedItem } from "@/parser";
import { registerActions } from "./hotkeyable-actions";
import type { WidgetManager } from "../overlay/interfaces";

import Widget from "../overlay/Widget.vue";
import ItemInfo from "./ItemInfo.vue";

const props = defineProps<{
  config: ItemCheckWidget;
}>();

const wm = inject<WidgetManager>("wm")!;

const checkPosition = ref({ x: 1, y: 1 });
const item = ref<ParsedItem | null>(null);

registerActions();

MainProcess.onEvent("MAIN->CLIENT::item-text", (e) => {
  if (e.target !== "item-check") return;

  checkPosition.value = e.position;
  item.value = parseClipboard(e.clipboard).unwrapOr(null);
  if (item.value) {
    wm.show(props.config.wmId);
  }
});

props.config.wmWants = "hide";

const anchor = computed(() => {
  const width = wm.size.value.width;
  const poePanelWidth = wm.poePanelWidth.value;

  const side =
    checkPosition.value.x > Host.screenX + width / 2 ? "inventory" : "stash";

  return {
    pos: side === "stash" ? "cl" : "cr",
    y: 50,
    x:
      side === "stash"
        ? (poePanelWidth / width) * 100
        : ((width - poePanelWidth) / width) * 100,
  };
});
</script>
