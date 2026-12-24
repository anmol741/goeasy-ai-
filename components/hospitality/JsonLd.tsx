// Renders one or more JSON-LD blocks. "<" is escaped as recommended in the
// Next.js JSON-LD guide, so text can never close the script tag.
export default function JsonLd({ data }: { data: object[] }) {
  return (
    <>
      {data.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
