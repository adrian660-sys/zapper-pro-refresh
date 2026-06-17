import Link from "next/link";

type DemoNoticeProps = {
  title: string;
  description: string;
  liveUrl: string;
};

export function DemoNotice({ title, description, liveUrl }: DemoNoticeProps) {
  return (
    <div className="demo-notice">
      <div className="demo-notice-badge">Demo prototip</div>
      <h2>{title}</h2>
      <p>{description}</p>
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        {"Odpri na obstoje\u010di strani"}
      </a>
      <p className="demo-notice-note">
        {"Ta razli\u010dica je stati\u010den predogled. Interaktivne funkcije (prijava, forum, nakup) so na "}
        <Link href="https://zapper-pro.si" target="_blank" rel="noopener noreferrer">
          zapper-pro.si
        </Link>
        .
      </p>
    </div>
  );
}
