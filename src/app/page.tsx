"use client";

import { useState, useMemo, useEffect } from "react";

type SyllabusItem = {
  id: string;
  text: string;
  time: string;
  missing?: boolean;
};

type SyllabusGroup = {
  title: string;
  highlight?: boolean;
  items: SyllabusItem[];
};

type SyllabusSection = {
  subject: string;
  shortLabel: string;
  subtitle: string;
  accent: "emerald" | "amber" | "sky" | "violet" | "rose";
  groups: SyllabusGroup[];
};

const SYLLABUS: SyllabusSection[] = [
  {
    subject: "Mathematics",
    shortLabel: "Maths",
    subtitle: "PW NIMCET Theory",
    accent: "emerald",
    groups: [
      {
        title: "1. Basic Mathematics",
        items: [
          { id: "m-1", text: "#1 Basic Mathematics (Inequalities) Part 1", time: "1:30:45" },
          { id: "m-2", text: "#8 Basic Mathematics (Inequalities) Part 2", time: "1:33:10" },
          { id: "m-3", text: "#9 Basic Mathematics (Logarithmic & Exponential)", time: "1:36:38" },
        ],
      },
      {
        title: "2. Quadratic Equation",
        items: [
          { id: "m-4", text: "#2 Quadratic Equation Part-I", time: "1:35:16" },
          { id: "m-5", text: "#3 Quadratic Equation Part-2", time: "1:37:32" },
          { id: "m-6", text: "#4 Quadratic Equation Location of Roots", time: "1:18:22" },
        ],
      },
      {
        title: "3. Sequence and Series",
        items: [
          { id: "m-7", text: "#5 Sequence and Series (AP)", time: "1:14:05" },
          { id: "m-8", text: "#10 Sequence and Series (GP)", time: "1:12:59" },
          { id: "m-9", text: "#12 Sequence and Series (AM, GM, HM)", time: "1:35:37" },
          { id: "m-10", text: "#6 Sequence and Series (Special Series)", time: "1:29:10" },
        ],
      },
      {
        title: "4. Set Theory and Relations",
        items: [
          { id: "m-11", text: "#7 Set and Relations Part 1", time: "1:32:24" },
          { id: "m-12", text: "#13 Set and Relations Part 2", time: "1:20:21" },
          { id: "m-13", text: "#14 Relation and Types of Relations", time: "1:37:22" },
        ],
      },
      {
        title: "5. Permutation & Combination",
        items: [
          { id: "m-14", text: "MISSING: Part 1 (Search: PW NIMCET Permutation and Combinations Part 1)", time: "", missing: true },
          { id: "m-15", text: "#15 Permutation and Combinations Part-2", time: "1:21:47" },
          { id: "m-16", text: "#16 Permutation and Combinations Part-3", time: "1:23:38" },
          { id: "m-17", text: "#17 Permutation and Combinations Part-4", time: "1:07:24" },
          { id: "m-18", text: "#18 Permutation and Combinations Part-5", time: "1:04:18" },
          { id: "m-19", text: "#19 Permutation and Combinations Part-6", time: "1:04:30" },
        ],
      },
      {
        title: "6. Binomial Theorem",
        items: [
          { id: "m-20", text: "MISSING: Part 1 (Search: PW NIMCET Binomial Theorem Part 1)", time: "", missing: true },
          { id: "m-21", text: "#20 Binomial Theorem Part-2", time: "1:02:24" },
          { id: "m-22", text: "#21 Binomial Theorem Part-3", time: "1:04:14" },
          { id: "m-23", text: "#22 Binomial Theorem Part-4", time: "1:10:56" },
        ],
      },
      {
        title: "7. Matrices, Determinants & Linear Eq.",
        items: [
          { id: "m-24", text: "#23 Matrices And Determinants Part 1", time: "1:07:12" },
          { id: "m-25", text: "#24 Matrices And Determinants Part 2", time: "1:02:29" },
          { id: "m-26", text: "#25 Matrices And Determinants Part 3", time: "1:11:42" },
          { id: "m-27", text: "#26 Matrices And Determinants Part 4", time: "1:05:36" },
          { id: "m-28", text: "#27 Determinants and Properties", time: "1:03:41" },
          { id: "m-29", text: "#28 System of Linear Equation Part 1", time: "1:06:29" },
          { id: "m-30", text: "#29 System of Linear Equation Part 2", time: "1:03:04" },
        ],
      },
      {
        title: "8. Trigonometry",
        items: [
          { id: "m-31", text: "#30 Trigonometric Ratio & Function Part 1", time: "1:12:17" },
          { id: "m-32", text: "#31 Trigonometric Ratio & Function Part 2", time: "2:11:29" },
          { id: "m-33", text: "#32 Trigonometry Equation Part-I", time: "1:03:20" },
          { id: "m-34", text: "#33 Trigonometry Equation Part-2", time: "1:01:37" },
          { id: "m-35", text: "#34 Trigonometry Equation Part-3", time: "1:09:27" },
          { id: "m-36", text: "#35 Inverse Trigonometry Function Part-1", time: "1:10:56" },
          { id: "m-37", text: "#37 Inverse Trigonometry Function Part-2", time: "1:01:50" },
          { id: "m-38", text: "#38 Inverse Trigonometry Function PYQ & Problems", time: "1:04:24" },
        ],
      },
      {
        title: "9. Solution of Triangles & Height/Distance",
        items: [
          { id: "m-39", text: "#39 Introduction To Solution of Triangles Part 1", time: "1:08:13" },
          { id: "m-40", text: "#41 Solution of Triangles Part-2", time: "1:03:16" },
          { id: "m-41", text: "#42 Solutions Of Triangles Part 3", time: "1:02:01" },
          { id: "m-42", text: "#43 Height And Distance Part 1", time: "1:03:37" },
          { id: "m-43", text: "#44 Height And Distance Part 2", time: "1:10:10" },
        ],
      },
      {
        title: "10. Functions & Calculus",
        items: [
          { id: "m-44", text: "#45 Functions Of Calculus Part 1", time: "1:03:41" },
          { id: "m-45", text: "#46 Functions Of Calculus Part 2", time: "1:06:20" },
          { id: "m-46", text: "#47 Functions Of Calculus One Shot", time: "1:14:04" },
          { id: "m-47", text: "#57 LIMIT, CONTINUITY & DIFFERENTIABILITY Part 1", time: "3:05:43" },
          { id: "m-48", text: "#58 LIMIT, CONTINUITY & DIFFERENTIABILITY Part 2", time: "1:28:46" },
          { id: "m-49", text: "#60 Applications Of Derivatives One Shot", time: "2:59:49" },
        ],
      },
      {
        title: "11. Probability & Statistics",
        items: [
          { id: "m-50", text: "#50 Probability Part 1", time: "1:30:18" },
          { id: "m-51", text: "MISSING: Probability Part 2 (Search: PW NIMCET Probability Part 2 Shashank Sir)", time: "", missing: true },
          { id: "m-52", text: "#51 Probability Part 3", time: "1:20:34" },
          { id: "m-53", text: "#52 Statistics Part 1", time: "1:06:08" },
          { id: "m-54", text: "#53 Statistics Part 2", time: "1:06:07" },
        ],
      },
    ],
  },
  {
    subject: "Maths PYQs",
    shortLabel: "PYQs",
    subtitle: "ACME Academy · 18 Lectures",
    accent: "amber",
    groups: [
      {
        title: "ACME Academy PYQs & Core Topics (Vector, Coordinate, Integration)",
        highlight: true,
        items: [
          { id: "a-1", text: "Set Theory NIMCET PYQs 2008-2022", time: "" },
          { id: "a-2", text: "Quadratic Equation PYQs 2008-2023 One-Shot", time: "1:43:39" },
          { id: "a-3", text: "Sequence Series PYQs 2008-2022", time: "1:24:51" },
          { id: "a-4", text: "Statistics PYQs 2008-2022", time: "59:50" },
          { id: "a-5", text: "Permutation & Combination PYQs 2008-2022", time: "1:11:01" },
          { id: "a-6", text: "Probability One-shot Part-1 PYQs", time: "1:22:41" },
          { id: "a-7", text: "Probability One-shot Part-2 PYQs", time: "1:11:01" },
          { id: "a-8", text: "Probability Concept Boosting Part-3 PYQs", time: "28:56" },
          { id: "a-9", text: "Trigonometry Ratios & Identities Part-1", time: "56:20" },
          { id: "a-10", text: "Trigonometry Ratios & Identities Part-2", time: "42:56" },
          { id: "a-11", text: "Trigonometry Equations PYQs", time: "1:01:26" },
          { id: "a-12", text: "Inverse Trigonometric Functions PYQs", time: "49:21" },
          { id: "a-13", text: "Vector One Shot Concept + PYQs", time: "5:22:34" },
          { id: "a-14", text: "Point Straight Line (PSL) PYQs", time: "1:28:11" },
          { id: "a-15", text: "Circle One-Shot PYQs", time: "48:26" },
          { id: "a-16", text: "Conic Section One-Shot PYQs", time: "1:38:15" },
          { id: "a-17", text: "Calculus One Shot Concept + PYQs", time: "3:21:31" },
          { id: "a-18", text: "Integral Calculus Complete PYQs", time: "2:30:37" },
        ],
      },
    ],
  },
  {
    subject: "Logical Reasoning",
    shortLabel: "Reasoning",
    subtitle: "PW NIMCET · 17 Lectures",
    accent: "sky",
    groups: [
      {
        title: "All Reasoning Classes",
        items: [
          { id: "lr-1", text: "Class 1: Introduction to Reasoning", time: "26:54" },
          { id: "lr-2", text: "Class 2: Blood Relation", time: "53:15" },
          { id: "lr-3", text: "Class 3: Number Series", time: "51:24" },
          { id: "lr-4", text: "Class 4: Alphanumeric Series", time: "55:06" },
          { id: "lr-5", text: "Class 5: Analogy", time: "54:26" },
          { id: "lr-6", text: "Class 6: Letter series", time: "43:46" },
          { id: "lr-7", text: "Class 7: Direction and distance", time: "47:06" },
          { id: "lr-8", text: "Class 8: Odd And Out", time: "51:36" },
          { id: "lr-9", text: "Class 9: Ranking And Comparison", time: "49:26" },
          { id: "lr-10", text: "Class 10: Venn Diagram", time: "36:17" },
          { id: "lr-11", text: "Class 11: Syllogism 1", time: "47:51" },
          { id: "lr-12", text: "Class 12: Syllogism 2", time: "48:15" },
          { id: "lr-13", text: "Class 13: Inequality", time: "46:26" },
          { id: "lr-14", text: "Class 14: Data Sufficiency", time: "43:16" },
          { id: "lr-15", text: "Class 15: Counting of figures", time: "46:56" },
          { id: "lr-16", text: "Class 16: Statements Based Questions Part 1", time: "45:26" },
          { id: "lr-17", text: "Class 17: Statements Based Questions Part 2", time: "29:46" },
        ],
      },
    ],
  },
  {
    subject: "Computer Awareness",
    shortLabel: "Computer",
    subtitle: "PW NIMCET · Class 1 to 81",
    accent: "violet",
    groups: [
      {
        title: "Part 1: Fundamentals & Hardware",
        items: [
          { id: "ca-1", text: "Class 1: Computer Basics", time: "1:03:30" },
          { id: "ca-2", text: "Class 2: Evolution & Generation Part 1", time: "1:05:13" },
          { id: "ca-3", text: "Class 3: Evolution & Generation Part 2", time: "1:03:02" },
          { id: "ca-4", text: "Class 4: Types Of Computers", time: "1:08:46" },
          { id: "ca-5", text: "Class 5: Doubt & Question Solving", time: "1:08:13" },
          { id: "ca-6", text: "Class 6: Computer Organisation", time: "1:08:41" },
          { id: "ca-7", text: "Class 7: INPUT Devices", time: "1:15:07" },
          { id: "ca-8", text: "Class 8: Output Devices", time: "1:06:31" },
          { id: "ca-9", text: "Class 9: Leaderboard quiz", time: "59:51" },
          { id: "ca-10", text: "Class 10: Primary Memory", time: "1:07:23" },
          { id: "ca-11", text: "Class 11: Secondary Storage Devices", time: "1:04:11" },
          { id: "ca-12", text: "Class 12: System Devices", time: "1:01:45" },
          { id: "ca-13", text: "Class 13: Practice Session", time: "58:45" },
        ],
      },
      {
        title: "Part 2: Software & Operating System",
        items: [
          { id: "ca-14", text: "Class 14: Intro to Computer Software", time: "1:08:20" },
          { id: "ca-15", text: "Class 15: Leader Board Quiz", time: "58:26" },
          { id: "ca-16", text: "Class 16: Operating System", time: "1:02:30" },
          { id: "ca-17", text: "Class 17: Process, Memory & File Mgmt", time: "1:03:31" },
          { id: "ca-18", text: "Class 18: Doubt & Practice Session", time: "1:00:26" },
          { id: "ca-19", text: "Class 19: Process Management Formulas", time: "1:03:41" },
          { id: "ca-20", text: "Class 20: Memory Management", time: "1:05:51" },
          { id: "ca-21", text: "Class 21: Measuring Units of Memory", time: "1:07:21" },
          { id: "ca-22", text: "Class 22: File Management", time: "1:05:30" },
          { id: "ca-23", text: "Class 23: Practice Session", time: "1:04:26" },
          { id: "ca-24", text: "Class 24: Leader Board Quiz", time: "1:01:46" },
          { id: "ca-25", text: "Class 25: Microsoft Window", time: "59:36" },
          { id: "ca-26", text: "Class 26: Microsoft Windows Shortcuts", time: "1:00:36" },
          { id: "ca-27", text: "Class 27: Leaderboard Quiz -4", time: "58:11" },
          { id: "ca-28", text: "Class 28: Microsoft Word", time: "1:01:21" },
          { id: "ca-29", text: "Class 29: Microsoft Excel", time: "1:02:46" },
          { id: "ca-30", text: "Class 30: Microsoft Powerpoint", time: "1:01:46" },
          { id: "ca-31", text: "Class 31: Leaderboard Quiz", time: "1:04:30" },
          { id: "ca-32", text: "Class 32: Leaderboard Quiz", time: "59:11" },
        ],
      },
      {
        title: "Part 3: Data Representation & Digital Logic",
        items: [
          { id: "ca-33", text: "Class 33: Number Systems Intro", time: "1:05:02" },
          { id: "ca-34", text: "Class 34: Binary & Decimal Numbers", time: "58:16" },
          { id: "ca-35", text: "Class 35: Leaderboard Quiz", time: "1:04:36" },
          { id: "ca-36", text: "Class 36: Doubt & Practice", time: "1:05:51" },
          { id: "ca-37", text: "Class 37: Complements", time: "1:02:00" },
          { id: "ca-38", text: "Class 38: Binary Arithmetic", time: "1:05:25" },
          { id: "ca-39", text: "Class 39: Floating & Fixed Point", time: "1:03:26" },
          { id: "ca-40", text: "Class 40: Leaderboard Quiz", time: "58:05" },
          { id: "ca-41", text: "Class 41: Doubt & Practice", time: "1:09:57" },
          { id: "ca-42", text: "Class 42: Floating Point Numbers", time: "1:13:09" },
          { id: "ca-43", text: "Class 43: PYQs Floating Point", time: "1:04:24" },
          { id: "ca-44", text: "Class 44: Boolean Algebra & Gates Part 1", time: "1:17:58" },
          { id: "ca-45", text: "Class 45: Boolean Algebra & Adv Gates", time: "1:04:46" },
          { id: "ca-46", text: "Class 46: Boolean Formulas & Postulates", time: "1:02:35" },
          { id: "ca-47", text: "Class 47: K-Maps Part 1", time: "1:08:44" },
          { id: "ca-48", text: "Class 48: K-Maps Part 2", time: "1:19:32" },
          { id: "ca-49", text: "Class 49: SOP Simplification K-Maps", time: "1:05:52" },
          { id: "ca-50", text: "Class 50: POS Simplification K-Maps", time: "1:20:40" },
          { id: "ca-51", text: "Class 51: Boolean & Logic Simplification", time: "1:04:34" },
          { id: "ca-52", text: "Class 52: 2's Complement Add/Sub", time: "1:04:08" },
          { id: "ca-53", text: "Class 53: Leaderboard Quiz 9", time: "1:04:20" },
          { id: "ca-54", text: "Class 54: Gates Using NAND & NOR", time: "58:37" },
          { id: "ca-55", text: "Class 55: Combinational Circuits", time: "1:02:32" },
          { id: "ca-56", text: "Class 56: Sequential Circuits", time: "56:18" },
          { id: "ca-57", text: "Class 57: Practice Set", time: "1:14:25" },
          { id: "ca-58", text: "Class 58: Multiplexers & Demux", time: "1:01:07" },
          { id: "ca-59", text: "Class 59: Latches Explained", time: "1:05:18" },
          { id: "ca-60", text: "Class 60: Flip Flops Part 1", time: "1:04:18" },
          { id: "ca-61", text: "Class 61: Flip Flops Part 2", time: "58:49" },
          { id: "ca-62", text: "Class 62: Leaderboard Quiz 11", time: "1:00:44" },
          { id: "ca-63", text: "Class 63: Practice Questions", time: "1:03:01" },
          { id: "ca-64", text: "Class 64: SR & JK Flip Flops", time: "1:04:53" },
          { id: "ca-65", text: "Class 65: D & T Flip Flops", time: "1:03:35" },
          { id: "ca-66", text: "Class 66: Registers in Sequential Circuits", time: "1:01:29" },
          { id: "ca-67", text: "Class 67: Leaderboard Quiz 12", time: "1:04:13" },
          { id: "ca-68", text: "Class 68: Circuit Practice", time: "1:06:08" },
        ],
      },
      {
        title: "Part 4: Networking, Security & DBMS",
        items: [
          { id: "ca-69", text: "Class 69: Computer Networks Part 1", time: "1:04:12" },
          { id: "ca-70", text: "MISSING: Class 70 (Search: PW NIMCET Computer Networks Class 70)", time: "", missing: true },
          { id: "ca-71", text: "Class 71: Computer Networks Part 2", time: "1:05:08" },
          { id: "ca-72", text: "Class 72: Computer Security & Privacy Part 1", time: "1:02:17" },
          { id: "ca-73", text: "Class 73: Computer Security & Privacy Part 2", time: "1:07:09" },
          { id: "ca-74", text: "Class 74: Computer Viruses", time: "1:06:40" },
          { id: "ca-75", text: "Class 75: Doubt Session & PYQs", time: "45:28" },
          { id: "ca-76", text: "Class 76: Leaderboard Quiz 14", time: "57:01" },
          { id: "ca-77", text: "Class 77: Doubt Session & Quiz-15", time: "1:04:53" },
          { id: "ca-78", text: "Class 78: DBMS Fundamentals", time: "56:37" },
          { id: "ca-79", text: "Class 79: SQL Basics", time: "1:02:18" },
          { id: "ca-80", text: "Class 80: SQL Commands", time: "59:25" },
          { id: "ca-81", text: "Class 81: Computer Awareness Mock Test 1", time: "" },
        ],
      },
    ],
  },
  {
    subject: "General English",
    shortLabel: "English",
    subtitle: "Adda247 CUET PG · 32 Lectures",
    accent: "rose",
    groups: [
      {
        title: "Part 1: Grammar Concepts (Theory)",
        items: [
          { id: "en-1", text: "Orientation Class", time: "51:39" },
          { id: "en-2", text: "Parts of Speech Part 1", time: "34:03" },
          { id: "en-3", text: "Parts of Speech Part 2", time: "46:27" },
          { id: "en-4", text: "Parts of Speech Part 3", time: "54:13" },
          { id: "en-5", text: "Subject Verb Concord", time: "40:33" },
          { id: "en-6", text: "Idioms & Phrases", time: "44:10" },
          { id: "en-7", text: "English Usage Errors", time: "47:03" },
          { id: "en-8", text: "Jumbled Para", time: "52:55" },
          { id: "en-9", text: "Sentence Correction", time: "47:08" },
          { id: "en-10", text: "Sentence Improvement", time: "44:32" },
          { id: "en-11", text: "Sentence Rearrangement Part 1", time: "48:15" },
          { id: "en-12", text: "Sentence Rearrangement Part 2", time: "53:25" },
          { id: "en-13", text: "One Word Substitution", time: "52:04" },
          { id: "en-14", text: "Synonyms and Antonyms Part 1", time: "53:15" },
          { id: "en-15", text: "Synonyms and Antonyms Part 2", time: "49:46" },
        ],
      },
      {
        title: "Part 2: Grammar PYQ Practice (17 Classes)",
        items: [
          { id: "en-p1", text: "Practice 1", time: "49:49" },
          { id: "en-p2", text: "Practice 2", time: "52:53" },
          { id: "en-p3", text: "Practice 3", time: "46:36" },
          { id: "en-p4", text: "Practice 4", time: "50:38" },
          { id: "en-p5", text: "Practice 5", time: "45:56" },
          { id: "en-p6", text: "Practice 6", time: "50:35" },
          { id: "en-p7", text: "Practice 7", time: "51:11" },
          { id: "en-p8", text: "Practice 8", time: "54:52" },
          { id: "en-p9", text: "Practice 9", time: "48:42" },
          { id: "en-p10", text: "Practice 10", time: "47:16" },
          { id: "en-p11", text: "Practice 11", time: "54:47" },
          { id: "en-p12", text: "Practice 12", time: "56:49" },
          { id: "en-p13", text: "Practice 13", time: "52:24" },
          { id: "en-p14", text: "Practice 14", time: "52:54" },
          { id: "en-p15", text: "Practice 15", time: "51:39" },
          { id: "en-p16", text: "Practice 16", time: "50:15" },
          { id: "en-p17", text: "Practice 17", time: "" },
        ],
      },
    ],
  },
];

function parseDurationSeconds(str: string): number {
  if (!str) return 0;
  return str
    .split("/")
    .map((part) => {
      const nums = part.trim().split(":").map(Number);
      if (nums.some(isNaN)) return 0;
      if (nums.length === 3) return nums[0] * 3600 + nums[1] * 60 + nums[2];
      if (nums.length === 2) return nums[0] * 60 + nums[1];
      return 0;
    })
    .reduce((a, b) => a + b, 0);
}

function formatHours(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs === 0) return `${mins}m`;
  return `${hrs}h ${mins}m`;
}

export default function Home() {
  const [savedChecked, setSavedChecked] = useState<Record<string, boolean>>({});
  const [draftChecked, setDraftChecked] = useState<Record<string, boolean>>({});
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [menuOpen, setMenuOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "done" | "missing">("all");
  const [activeSubject, setActiveSubject] = useState("ALL");

  useEffect(() => {
    fetch("/api/progress")
      .then((res) => res.json())
      .then((data) => {
        const map: Record<string, boolean> = {};
        if (Array.isArray(data?.checkedIds)) {
          data.checkedIds.forEach((id: string) => {
            map[id] = true;
          });
        }
        setSavedChecked(map);
        setDraftChecked(map);
      })
      .catch((err) => {
        console.error("Failed to load progress:", err);
        setToast({ type: "error", text: "Failed to load saved progress" });
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleItem = (id: string) => {
    setDraftChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectSubject = (subject: string) => {
    setActiveSubject(subject);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pendingChangesCount = useMemo(() => {
    const allIds = new Set([...Object.keys(savedChecked), ...Object.keys(draftChecked)]);
    let count = 0;
    allIds.forEach((id) => {
      if (Boolean(savedChecked[id]) !== Boolean(draftChecked[id])) count++;
    });
    return count;
  }, [savedChecked, draftChecked]);

  const handleDiscard = () => {
    setDraftChecked(savedChecked);
  };

  const handleSave = async () => {
    if (pendingChangesCount === 0 || saving) return;
    setSaving(true);
    try {
      const checkedIds = Object.keys(draftChecked).filter((id) => draftChecked[id]);
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkedIds }),
      });
      if (!res.ok) throw new Error("Save failed");
      const data = await res.json();
      const updatedMap: Record<string, boolean> = {};
      if (Array.isArray(data?.checkedIds)) {
        data.checkedIds.forEach((id: string) => {
          updatedMap[id] = true;
        });
      }
      setSavedChecked(updatedMap);
      setDraftChecked(updatedMap);
      setToast({ type: "success", text: "Progress saved" });
    } catch (err) {
      console.error("Save error:", err);
      setToast({ type: "error", text: "Could not save changes. Please retry." });
    } finally {
      setSaving(false);
    }
  };

  const toggleCollapse = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const stats = useMemo(() => {
    let total = 0;
    let done = 0;
    let totalSec = 0;
    let doneSec = 0;
    const bySubject: Record<
      string,
      { total: number; done: number; pct: number; totalSec: number; doneSec: number }
    > = {};

    SYLLABUS.forEach((sec) => {
      let sTotal = 0;
      let sDone = 0;
      let sTotalSec = 0;
      let sDoneSec = 0;

      sec.groups.forEach((g) => {
        g.items.forEach((item) => {
          const secDur = parseDurationSeconds(item.time);
          sTotal++;
          total++;
          sTotalSec += secDur;
          totalSec += secDur;
          if (draftChecked[item.id]) {
            sDone++;
            done++;
            sDoneSec += secDur;
            doneSec += secDur;
          }
        });
      });

      bySubject[sec.subject] = {
        total: sTotal,
        done: sDone,
        pct: sTotal ? Math.round((sDone / sTotal) * 100) : 0,
        totalSec: sTotalSec,
        doneSec: sDoneSec,
      };
    });

    return {
      total,
      done,
      pct: total ? Math.round((done / total) * 100) : 0,
      totalSec,
      doneSec,
      remainingSec: Math.max(0, totalSec - doneSec),
      bySubject,
    };
  }, [draftChecked]);

  const accentMap = {
    emerald: {
      bar: "bg-emerald-500",
      border: "border-emerald-500/70",
      badge: "bg-emerald-500/15 text-emerald-400",
      text: "text-emerald-400",
    },
    amber: {
      bar: "bg-amber-500",
      border: "border-amber-500/70",
      badge: "bg-amber-500/15 text-amber-400",
      text: "text-amber-400",
    },
    sky: {
      bar: "bg-sky-500",
      border: "border-sky-500/70",
      badge: "bg-sky-500/15 text-sky-400",
      text: "text-sky-400",
    },
    violet: {
      bar: "bg-violet-500",
      border: "border-violet-500/70",
      badge: "bg-violet-500/15 text-violet-400",
      text: "text-violet-400",
    },
    rose: {
      bar: "bg-rose-500",
      border: "border-rose-500/70",
      badge: "bg-rose-500/15 text-rose-400",
      text: "text-rose-400",
    },
  };

  return (
    <div className="min-h-screen bg-[#08090c] text-zinc-100 font-sans">
      {/* Sticky Top Navbar (Mobile Hamburger + Desktop Save) */}
      <nav className="sticky top-0 z-30 bg-[#08090c]/90 backdrop-blur border-b border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open subjects menu"
              className="md:hidden p-2 -ml-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-900 transition cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <div className="min-w-0">
              <span className="text-sm sm:text-base font-semibold tracking-tight text-white block truncate">
                NIMCET 2027 Tracker
              </span>
              <span className="md:hidden text-[11px] text-zinc-400 block truncate">
                {activeSubject === "ALL" ? "All Subjects" : activeSubject}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={pendingChangesCount === 0 || saving}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition shrink-0 ${pendingChangesCount > 0
                ? "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 cursor-pointer shadow-lg shadow-emerald-500/20"
                : "bg-zinc-900 border border-zinc-800 text-zinc-500 cursor-not-allowed"
              }`}
          >
            {saving
              ? "Saving..."
              : pendingChangesCount > 0
                ? `Save (${pendingChangesCount})`
                : "Saved"}
          </button>
        </div>
      </nav>

      {/* Mobile Hamburger Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[82vw] bg-zinc-950 border-r border-zinc-800 p-4 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
              <div>
                <h2 className="text-sm font-semibold text-white">Subjects</h2>
                <p className="text-[11px] text-zinc-500">
                  {stats.done}/{stats.total} completed ({stats.pct}%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="space-y-1.5 overflow-y-auto flex-1">
              <button
                type="button"
                onClick={() => selectSubject("ALL")}
                className={`w-full text-left px-3 py-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${activeSubject === "ALL"
                    ? "bg-zinc-900 border-zinc-600 text-white"
                    : "bg-zinc-950 border-transparent text-zinc-400 hover:bg-zinc-900/60"
                  }`}
              >
                <span className="text-sm font-medium">All Subjects</span>
                <span className="text-xs tabular-nums text-zinc-400">{stats.pct}%</span>
              </button>

              {SYLLABUS.map((sec) => {
                const s = stats.bySubject[sec.subject];
                const style = accentMap[sec.accent];
                const isSelected = activeSubject === sec.subject;
                return (
                  <button
                    key={sec.subject}
                    type="button"
                    onClick={() => selectSubject(sec.subject)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition cursor-pointer ${isSelected
                        ? `bg-zinc-900 ${style.border}`
                        : "bg-zinc-950 border-zinc-900 hover:bg-zinc-900/60"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-medium text-zinc-100 truncate">
                        {sec.subject}
                      </span>
                      <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded tabular-nums ${style.badge}`}>
                        {s.pct}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1.5 tabular-nums">
                      <span>{s.done}/{s.total} lectures</span>
                      <span>{formatHours(s.totalSec - s.doneSec)} left</span>
                    </div>
                    <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${style.bar} rounded-full`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-6 md:py-10 pb-32">
        {/* Desktop Intro */}
        <p className="hidden md:block text-zinc-400 text-sm mb-6">
          Mathematics, PYQs, Logical Reasoning, Computer Awareness &amp; General English
        </p>

        {/* Overview Metrics */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 md:p-6 mb-5">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Overall Progress
              </p>
              <div className="flex items-baseline gap-2.5 mt-1">
                <span className="text-4xl font-bold text-white tabular-nums">
                  {loading ? "—" : `${stats.pct}%`}
                </span>
                <span className="text-sm text-zinc-400 tabular-nums">
                  {stats.done} / {stats.total} completed
                </span>
              </div>
            </div>

            <div className="flex gap-6 text-xs tabular-nums">
              <div>
                <p className="text-zinc-500">Watched</p>
                <p className="text-zinc-200 font-semibold text-sm mt-0.5">
                  {formatHours(stats.doneSec)}
                </p>
              </div>
              <div>
                <p className="text-zinc-500">Remaining</p>
                <p className="text-zinc-200 font-semibold text-sm mt-0.5">
                  {formatHours(stats.remainingSec)}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
        </div>

        {/* 5 Subject Cards (Desktop Grid) */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {SYLLABUS.map((sec) => {
            const s = stats.bySubject[sec.subject];
            const isSelected = activeSubject === sec.subject;
            const style = accentMap[sec.accent];
            return (
              <button
                key={sec.subject}
                type="button"
                onClick={() => selectSubject(isSelected ? "ALL" : sec.subject)}
                className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${isSelected
                    ? `bg-zinc-900 ${style.border}`
                    : "bg-zinc-900/40 border-zinc-800 hover:border-zinc-700"
                  }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-medium text-zinc-100 text-sm truncate">
                    {sec.shortLabel}
                  </span>
                  <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded tabular-nums ${style.badge}`}>
                    {s.pct}%
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 mb-2.5 tabular-nums">
                  {s.done}/{s.total} · {formatHours(s.totalSec - s.doneSec)} left
                </p>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${style.bar} rounded-full transition-all duration-300`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className="sticky top-14 z-20 mb-8 bg-[#08090c]/95 backdrop-blur pt-2 pb-2">
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-2 flex flex-col md:flex-row gap-2 shadow-lg">
            <div className="relative flex-1">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search lectures, chapters, or topics..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-3.5 pr-8 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200 text-sm cursor-pointer"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="flex gap-1.5 flex-wrap items-center">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "pending", label: "Pending" },
                  { id: "done", label: "Completed" },
                  { id: "missing", label: "Missing" },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${filter === btn.id
                      ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                      : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                    }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Checklist Content */}
        <div className="space-y-10">
          {SYLLABUS.filter(
            (sec) => activeSubject === "ALL" || activeSubject === sec.subject
          ).map((sec) => {
            const style = accentMap[sec.accent];
            return (
              <section key={sec.subject}>
                <div className="flex items-end justify-between border-b border-zinc-800 pb-2.5 mb-4">
                  <div>
                    <h2 className={`text-lg font-semibold ${style.text}`}>
                      {sec.subject}
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">{sec.subtitle}</p>
                  </div>
                  {activeSubject !== "ALL" && (
                    <button
                      type="button"
                      onClick={() => selectSubject("ALL")}
                      className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                    >
                      Show all subjects
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {sec.groups.map((group) => {
                    const visibleItems = group.items.filter((item) => {
                      const isDone = Boolean(draftChecked[item.id]);
                      if (filter === "done" && !isDone) return false;
                      if (filter === "pending" && isDone) return false;
                      if (filter === "missing" && !item.missing) return false;
                      if (
                        search.trim() &&
                        !item.text.toLowerCase().includes(search.toLowerCase())
                      ) {
                        return false;
                      }
                      return true;
                    });

                    if (visibleItems.length === 0) return null;

                    const groupDone = group.items.filter((i) => draftChecked[i.id]).length;
                    const groupTotal = group.items.length;
                    const groupPct = Math.round((groupDone / groupTotal) * 100);
                    const groupKey = `${sec.subject}-${group.title}`;
                    const isOpen = !collapsed[groupKey];

                    return (
                      <div
                        key={group.title}
                        className={`rounded-xl border overflow-hidden ${group.highlight
                            ? "bg-amber-950/10 border-amber-800/40"
                            : "bg-zinc-900/40 border-zinc-800"
                          }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleCollapse(groupKey)}
                          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-800/30 transition cursor-pointer"
                        >
                          <div className="flex-1 min-w-0">
                            <h3
                              className={`text-sm font-medium truncate ${group.highlight ? "text-amber-200" : "text-zinc-200"
                                }`}
                            >
                              {group.title}
                            </h3>
                            <div className="flex items-center gap-2.5 mt-1.5">
                              <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-300 ${groupPct === 100 ? "bg-emerald-500" : style.bar
                                    }`}
                                  style={{ width: `${groupPct}%` }}
                                />
                              </div>
                              <span className="text-[11px] text-zinc-500 tabular-nums">
                                {groupDone}/{groupTotal} ({groupPct}%)
                              </span>
                            </div>
                          </div>

                          <span className="text-zinc-500 text-xs shrink-0">
                            {isOpen ? "Hide" : "Show"}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-zinc-800/60">
                            {visibleItems.map((item) => {
                              const isDone = Boolean(draftChecked[item.id]);
                              const isDirty = Boolean(savedChecked[item.id]) !== isDone;

                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => toggleItem(item.id)}
                                  className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg border transition cursor-pointer ${isDirty
                                      ? "bg-emerald-950/20 border-emerald-500/50 text-white"
                                      : isDone
                                        ? "bg-zinc-950/40 border-zinc-800/50 text-zinc-500"
                                        : item.missing
                                          ? "bg-amber-950/15 border-amber-800/40 text-amber-200 hover:bg-amber-950/25"
                                          : "bg-zinc-950/70 border-zinc-800/80 text-zinc-200 hover:border-zinc-700"
                                    }`}
                                >
                                  <span
                                    className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center text-[10px] font-bold shrink-0 transition ${isDone
                                        ? "bg-emerald-500 border-emerald-500 text-zinc-950"
                                        : item.missing
                                          ? "border-amber-600/70 text-transparent"
                                          : "border-zinc-600 text-transparent"
                                      }`}
                                  >
                                    ✓
                                  </span>

                                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 min-w-0">
                                    <span
                                      className={`text-sm leading-snug ${isDone ? "line-through text-zinc-500" : ""
                                        }`}
                                    >
                                      {item.text}
                                    </span>

                                    <div className="flex items-center gap-2 shrink-0">
                                      {isDirty && (
                                        <span className="text-[10px] font-medium text-emerald-400">
                                          Unsaved
                                        </span>
                                      )}
                                      {item.time && (
                                        <span className="text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded w-fit tabular-nums">
                                          {item.time}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Floating Unsaved Changes Bar */}
      {pendingChangesCount > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-sm bg-zinc-900/95 backdrop-blur border border-zinc-700/80 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-200 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>
              {pendingChangesCount} unsaved {pendingChangesCount === 1 ? "change" : "changes"}
            </span>
          </div>

          <button
            type="button"
            onClick={handleDiscard}
            disabled={saving}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-rose-300 bg-red-700 border border-rose-500/30 hover:bg-rose-500/25 hover:text-rose-200 disabled:opacity-50 transition cursor-pointer"
          >
            Discard
          </button>
        </div>
      )}


      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-16 right-4 z-40 px-4 py-2.5 rounded-xl text-xs font-medium border shadow-xl ${toast.type === "success"
              ? "bg-emerald-950 border-emerald-700 text-emerald-200"
              : "bg-red-950 border-red-700 text-red-200"
            }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
