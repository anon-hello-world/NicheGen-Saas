import { ArrowRight } from "@nichegen/ui";
import { PublicHeading } from "../landing/marketing-shell";
export default function NotFound() {
  return (
    <>
      <PublicHeading
        label="404 · A little off the path"
        title="Let’s find a better starting point."
        description="That page does not exist. Explore the tools or head back to the NicheGen home page."
      />
      <div
        className="row"
        style={{ justifyContent: "center", paddingBottom: 60 }}
      >
        <a className="btn btn-primary" href="/">
          Back to home <ArrowRight size={15} />
        </a>
        <a className="btn btn-secondary" href="/tools">
          Explore tools
        </a>
      </div>
    </>
  );
}
