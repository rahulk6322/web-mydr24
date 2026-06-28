import { ComingSoon } from "@/components/coming-soon";

export const metadata = { title: "Blog" };

export default function Page() {
  return (
    <ComingSoon
      title="The MYDR24 blog"
      description="Health insights, product updates and stories from our community of patients and doctors."
    />
  );
}
