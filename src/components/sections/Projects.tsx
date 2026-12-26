import { openSourceContributions, projects } from "@/data";
import { PaperSheet, SectionHeading } from "@/components/notebook";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
	return (
		<PaperSheet id="projects">
			<SectionHeading
				title="Selected Projects"
				annotation="AI, graphics, and creative tooling builds, each linked to its repository."
			/>

			<div className="project-grid">
				{projects.map((p) => (
					<ProjectCard key={p.id} project={p} />
				))}
			</div>

			<section aria-labelledby="open-source-heading" className="mt-10">
				<h3
					id="open-source-heading"
					className="font-arch text-graphite text-2xl md:text-3xl"
				>
					Open source
				</h3>
				<p className="annotation text-graphite-soft mt-2 mb-5 max-w-2xl">
					Work contributed to other projects, each linked to a pull request.
				</p>
				<div className="project-grid">
					{openSourceContributions.map((p) => (
						<ProjectCard key={p.id} project={p} headingLevel="h4" />
					))}
				</div>
			</section>
		</PaperSheet>
	);
}
