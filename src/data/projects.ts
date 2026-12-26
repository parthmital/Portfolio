import type { Project } from "./types";

export const projects: Project[] = [
	{
		id: "neuroscan",
		title: "NeuroScan AI",
		summary:
			"MRI researchers need to know when a tumour model is wrong or reading the background.",
		highlights: [
			"Detected tumours with 0.9942 accuracy on 171 test images. Retrained with heads masked, 7 of 9 models still beat the majority rate.",
			"Segmented tumours in 3D with SegResNet: Dice 0.8717 on BraTS 2020, 0.7967 on 60 BraTS-Africa cases. Model disagreement flagged weak masks (external AUROC 0.87).",
			"Co-developed a FastAPI & React viewer with 3D views & PDF reports.",
			"Co-wrote two draft journal papers.",
		],
		github: "https://github.com/parthmital/NeuroScan-AI",
	},
	{
		id: "obsidian-flask",
		title: "The Obsidian Flask: RAG-Driven NPC Narrative Engine",
		summary:
			"Players want game characters that remember them without an LLM rewriting the rules.",
		highlights: [
			"Reduced attack success from 4.4% to 0.2% over 1,078 attacks by validating LLM output in LangGraph before it changes the game.",
			"Measured recall of facts 20+ turns old: 63.7% for scoped FAISS memory, 38.0% for generic RAG. Flat vectors led with 69.3%.",
			"Restored 160-turn games in 1.4 ms from SQLite snapshots, against 244.2 ms for full replay.",
			"Co-wrote a draft paper for IEEE Transactions on Games.",
		],
		github: "https://github.com/parthmital/RAG-Driven-NPC-Narrative-Engine",
	},
	{
		id: "neuralss",
		title: "NeuralSS: Neural Super-Sampling & Frame Generation",
		summary: "Players need sharper, smoother games on any GPU brand.",
		highlights: [
			"Upscaled 640x360 to 1080p at 27.67 ms a frame on a T4 with a recurrent PyTorch model, beating bicubic on 27 of 28 real clips.",
			"Distilled a fine-tuned RIFE 4.26 (34.23 dB vs 33.34 on 12 Middlebury sequences) into smaller models. At 48.1 ms, the low tier still misses its latency target.",
			"Removed cross-split duplicates from 12,300 items with perceptual hashes, DINOv2 & SIFT.",
			"Drafted a paper for the Journal of Real-Time Image Processing.",
		],
		github:
			"https://github.com/parthmital/High-Throughput-Neural-Super-Sampling",
	},
	{
		id: "ai-camera-match-for-blender",
		title: "AI Camera Match for Blender",
		summary:
			"3D artists matching a camera to one photo usually have to draw vanishing lines by hand.",
		highlights: [
			"Automated the match in 30.9 s on a GTX 1650, using GeoCalib for lens & tilt and MoGe-2 for metric depth in a separate Python process.",
			"Fitted the floor to find camera height, then built a textured proxy mesh. Its render covered 95.1% of the photo at 0 px shift.",
			"Exported fSpy files whose camera matrix matched within 1.4e-7 in Blender. Accuracy against real camera data is untested.",
		],
		github: "https://github.com/parthmital/Blender-AI-Camera-Match",
	},
	{
		id: "laptop-price-pipeline",
		title: "Laptop Price & Specification Pipeline",
		summary:
			"Free prototype for PickPCParts, an Indian price comparison site that updates listings largely by hand, automating laptop prices & specs.",
		highlights: [
			"Scrapes 3 stores, then spec-table rules + a local K2 Horizon 3.7B LLM fill a 42-field schema with per-field provenance",
			"0.9881 field accuracy, 0.020 hallucination rate on 756 labelled cells",
			"Cross-store matching: precision 1.0, recall 0.857",
			"SQLite price history & Next.js comparison app",
			"Costed at ~Rs 25 to 100/month on their server",
		],
		github: "https://github.com/parthmital/Laptop-Data-Scraper",
	},
	{
		id: "gta4-texture-pipeline",
		title: "GTA IV Texture Pipeline",
		summary:
			"GTA IV players who want sharper textures need a way to upscale, install and undo them.",
		highlights: [
			"Upscaled 139,451 textures 2x with 0 errors on Kaggle T4 GPUs, using separate models for colour, UI, normal & alpha maps.",
			"Converted them to 40.855 GB of Direct3D 9 DDS, with mipmaps that keep the original size at Medium quality.",
			"Wrote a Python archive packer & installer with full restore. OpenRAGE decoded 136,674 installed textures without errors, but the game still loaded them incorrectly.",
		],
		github: "https://github.com/parthmital/gta4-texture-pipeline",
	},
];

/** Upstream open-source work, linked to a pull request. */
export const openSourceContributions: Project[] = [
	{
		id: "uad-ng",
		title: "Universal Android Debloater (UAD-ng)",
		summary:
			"People removing preinstalled Android apps need backups that restore the right ones.",
		highlights: [
			"Corrected Rust restore code that could pick the wrong app when backup & phone order differed.",
			"Protected cached lists from bad downloads, fixed version ordering, isolated config tests & cut CI access.",
			"Earned co-author credit on six commits in merged maintainer PRs #1517 & #1531, which adapted my closed PR #1516.",
			"Authored PR #1567 for portable Windows storage, open with changes requested on 26 Dec 2026.",
		],
		github:
			"https://github.com/Universal-Debloater-Alliance/universal-android-debloater-next-generation/pull/1517",
	},
	{
		id: "tlou-remastered-pc",
		title: "The Last of Us Remastered PC: Launcher",
		summary:
			"People playing this PC port on handhelds and desktops need a launcher that fits both.",
		highlights: [
			"Redesigned the Python & Tkinter launcher as one window with three responsive layouts, keeping existing settings files compatible.",
			"Added keyboard control, focus restoration, reduced motion & theme switching.",
			"Tested contrast, saved preferences & dialogs. An audit of 24 captures from 375 to 1,440 px found no contrast failures or overflow.",
			"Merged upstream as PR #281 on 25 December 2026.",
		],
		github: "https://github.com/ravencaio/tlou-remastered-pc/pull/281",
	},
	{
		id: "monochrome",
		title: "Monochrome",
		summary:
			"Listeners want streamed tracks and their own files in one web player.",
		highlights: [
			"Rebuilt the responsive interface & split settings, storage, playback & styles into modules.",
			"Indexed local music in IndexedDB for shared search. Added Ctrl+K search, cross-device playback & download retries.",
			"Developed Studio on Web Audio, with speed from 0.25x to 4x & pitch of ±12 semitones.",
			"Submitted PR #1469 (464 files), open & not yet approved on 26 Dec 2026. I reported 291 headless & 18 end-to-end tests passing.",
		],
		github: "https://github.com/monochrome-music/monochrome/pull/1469",
	},
];
