import { Icon } from "./icons";

export function Guide({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="guide" popover="auto" role="dialog" aria-labelledby={`${id}-title`}>
      <button
        className="guide-close"
        type="button"
        autoFocus
        aria-label="Close guide"
        popoverTarget={id}
        popoverTargetAction="hide"
      >
        <Icon name="close" />
      </button>
      <h2 id={`${id}-title`}>{title}</h2>
      <dl>{children}</dl>
    </div>
  );
}

export function MixingBowlsGuide() {
  return (
    <Guide id="bowl-guide" title="Mixing bowls">
      <dt>Stainless steel</dt>
      <dd>Whisk a dressing, mix a batter or toss a salad. The bowls nest together to save shelf space.</dd>
      <dt>Care</dt>
      <dd>Wash with a soft sponge and dry before stacking.</dd>
    </Guide>
  );
}
