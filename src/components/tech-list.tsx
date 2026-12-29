const TechList = ({ items }: { items: string[] }) => (
    <ul aria-label="Technologies" className="mt-1 flex flex-wrap gap-2">
        {items.map((item) => (
            <li key={item} className="rounded-md bg-blush px-2.5 py-1 text-tag text-tag-ink">
                {item}
            </li>
        ))}
    </ul>
);

export default TechList;
