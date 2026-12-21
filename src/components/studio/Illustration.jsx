// Only static, locally authored SVG from art.js. No visitor or CMS markup.
export default function Illustration({ art }) {
  return (
    <i
      className="illustration"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: art }}
    />
  );
}
