import Badge from "../ui/Badge";

const toneMap = {
  ACTIVE: "success",
  FULL: "danger",
  MAINTENANCE: "warning",
  INACTIVE: "neutral",
};

export default function HostelStatusBadge({ status }) {
  return <Badge tone={toneMap[status] || "neutral"}>{status}</Badge>;
}
