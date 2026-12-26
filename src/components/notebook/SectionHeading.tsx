type Props = {
	title: string;
	annotation?: string;
};

export function SectionHeading({ title, annotation }: Props) {
	return (
		<header className="mb-7">
			<h2 className="font-arch text-graphite pencil-underline inline-block text-3xl md:text-4xl">
				{title}
			</h2>
			{annotation && (
				<p className="annotation text-graphite-soft mt-4 max-w-2xl">
					{annotation}
				</p>
			)}
		</header>
	);
}
