import { Copy } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { emailContent } from "@/lib/content";

const email = "abuhasnehrawand@gmail.com";

export function EmailCard() {
  const { t } = useTranslation("common");
  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    toast.success(t(emailContent.copied));
  };

  return (
    <button
      type="button"
      onClick={copyEmail}
      className="glass flex w-full items-center justify-between rounded-3xl p-5 transition-all hover:-translate-y-1 hover:elevate-float"
    >
      <div className="text-left">
        <p className="text-sm text-muted-foreground">{t(emailContent.label)}</p>
        <p className="font-display text-lg font-semibold">{email}</p>
      </div>

      <div className="flex size-11 items-center justify-center rounded-full bg-primary text-background">
        <Copy className="size-5" />
      </div>
    </button>
  );
}
