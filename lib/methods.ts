import type { MethodId, TestMethod } from "./types";

// Method codes, instrument IDs and limits are invented, but shaped like a
// real QC lab's so the prototype reads as plausible.
export const methods: Record<MethodId, TestMethod> = {
  dissolution: {
    id: "dissolution",
    code: "TM-DIS-014",
    name: "Dissolution",
    title: "Dissolution test",
    unit: "%",
    decimals: 0,
    range: { min: 0, max: 110 },
    spec: { min: 80, label: "Not less than 80% dissolved in 30 min" },
    instruments: ["DIS-02", "DIS-03"],
  },
  ph: {
    id: "ph",
    code: "TM-PH-003",
    name: "pH",
    title: "pH measurement",
    unit: "",
    decimals: 2,
    range: { min: 0, max: 14 },
    spec: { min: 6.8, max: 7.2, label: "6.80 to 7.20" },
    instruments: ["PHM-01", "PHM-04"],
  },
  moisture: {
    id: "moisture",
    code: "TM-KF-007",
    name: "Moisture (Karl Fischer)",
    title: "Moisture content",
    unit: "% w/w",
    decimals: 2,
    range: { min: 0, max: 100 },
    spec: { max: 0.5, label: "Not more than 0.50% w/w" },
    instruments: ["KF-01", "KF-02"],
  },
  assay: {
    id: "assay",
    code: "TM-HPLC-021",
    name: "Assay (HPLC)",
    title: "Assay by HPLC",
    unit: "%",
    decimals: 1,
    range: { min: 0, max: 150 },
    spec: { min: 95, max: 105, label: "95.0% to 105.0% of label claim" },
    instruments: ["HPLC-05", "HPLC-07"],
  },
};

/** In menu order. */
export const methodIds: readonly MethodId[] = [
  "dissolution",
  "ph",
  "moisture",
  "assay",
];
