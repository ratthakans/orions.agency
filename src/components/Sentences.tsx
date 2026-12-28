/** Sets a headline one sentence to a line, so a pair like "Agency mind. Documentary
 *  eye." never breaks in the middle of its second half. */
const Sentences = ({ text }: { text: string }) => (
  <>
    {(text.match(/[^.]+\./g) ?? [text]).map((s) => (
      <span key={s} className="block">{s.trim()} </span>
    ))}
  </>
);

export default Sentences;
