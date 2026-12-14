// Restrictive gate for the single manual unit. The Google tag makes its own
// final serving decision. Unknown region/state never authorizes a request.
type Flags = Record<number, boolean>;
export type Decision = {
  cmpStatus?: string;
  gdprApplies?: boolean;
  eventStatus?: string;
  tcString?: string;
  vendor?: { consents?: Flags; legitimateInterests?: Flags };
  purpose?: { consents?: Flags; legitimateInterests?: Flags };
  publisher?: { restrictions?: Record<number, Record<number, number>> };
};
export function adPermission(data: Decision | undefined, success: boolean) {
  if (
    !success ||
    !data ||
    data.cmpStatus !== "loaded" ||
    data.gdprApplies !== true ||
    !data.tcString ||
    !["tcloaded", "useractioncomplete"].includes(data.eventStatus || "")
  )
    return false;
  const google = 755;
  if (!data.vendor?.consents?.[google]) return false;
  return [1, 2, 3, 4, 7, 9, 10].every((id) => {
    const restriction = data.publisher?.restrictions?.[id]?.[google];
    if (restriction === 0) return false;
    if ([1, 3, 4].includes(id) || restriction === 1)
      return restriction !== 2 && data.purpose?.consents?.[id] === true;
    return (
      data.purpose?.legitimateInterests?.[id] === true &&
      data.vendor?.legitimateInterests?.[google] === true
    );
  });
}
