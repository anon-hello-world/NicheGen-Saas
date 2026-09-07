import { Link } from "react-router-dom";
import { useDemo } from "@nichegen/demo-data/react";
import {
  PageHeader,
  Badge,
  Button,
  MessagesSquare,
  BookOpen,
  MessageSquare,
  Alert,
} from "@nichegen/ui";
export default function Community() {
  const { notify } = useDemo();
  return (
    <>
      <PageHeader
        eyebrow="A SPACE TO SHARE"
        title="Create at your own pace."
        description="Find helpful resources, share a question, and explore what a creator community could become."
      />
      <div className="grid-3">
        {[
          [
            MessagesSquare,
            "Creator community",
            "A place for ideas, thoughtful feedback and conversations about the creative process.",
          ],
          [
            BookOpen,
            "Learning together",
            "Start with the practical walkthroughs in the guide, from your first reference to a reviewed schedule.",
          ],
          [
            MessageSquare,
            "Product feedback",
            "Help shape the product with a specific question, issue or idea. Your demo feedback appears in the admin inbox.",
          ],
        ].map(([Icon, title, description], i) => {
          const Mark = Icon as typeof MessagesSquare;
          return (
            <section className="card stack" key={String(title)}>
              <Mark />
              <h2>{String(title)}</h2>
              <p>{String(description)}</p>
              {i === 0 ? (
                <>
                  <Badge tone="orange">Community launch planned</Badge>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      notify(
                        "No community invitation URL is configured. The guide and local feedback inbox are available.",
                      )
                    }
                  >
                    View availability
                  </Button>
                </>
              ) : (
                <Link
                  className="btn btn-secondary"
                  to={i === 1 ? "/app/guide" : "/app/feedback"}
                >
                  {i === 1 ? "Open the guide" : "Share demo feedback"}
                </Link>
              )}
            </section>
          );
        })}
      </div>
      <Alert>
        No Discord, Slack or other external community is connected in this
        review.
      </Alert>
    </>
  );
}
