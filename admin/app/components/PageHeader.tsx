import Icon from "./Icon";

export default function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-8 flex items-start justify-between">
      <div>
        <h1 className="text-4xl font-bold tracking-tight [font-family:var(--font-display),Georgia,serif]">
          {title}
        </h1>
        <p className="mt-1 text-sm text-stone-500">{subtitle}</p>
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-orange-200 transition hover:from-orange-600 hover:to-orange-700"
        >
          <Icon name="plus" className="h-4 w-4" />
          {actionLabel}
        </button>
      )}
    </div>
  );
}
