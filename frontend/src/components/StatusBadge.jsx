import React from "react";

const labels = {
  pending: "Pending",
  in_process: "In Process",
  filed: "Filed",
  delayed: "Delayed",
  issued: "Issued",
  paid: "Paid",
  reviewing: "Reviewing",
  uploaded: "Uploaded",
  accepted: "Accepted"
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${status}`}>{labels[status] || status}</span>;
}
