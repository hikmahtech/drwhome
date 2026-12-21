/**
 * What an in-page tool can show: a verdict line, then rows of label / value / note.
 */
export type Tone = "good" | "warn" | "bad" | "plain";
export type Row = { label: string; value: string; note?: string; tone?: Tone };
export type Report = { verdict: string; tone: Tone; rows: Row[] };
