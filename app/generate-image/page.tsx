import { PromptInput } from "../_components";
import { ImagePageContent } from "./_components/ImagePageContent";

const Page = () => {
  return (
    <ImagePageContent>
      <PromptInput mode="image" />
    </ImagePageContent>
  );
};

export default Page;