export interface OpenSourceContribution {
  id: string;
  repository: string;
  pullRequest: string;
  contributionType: string;
  status: "Merged" | "Open" | "Closed";
  description: string;
  url: string;
}

export const contributions: OpenSourceContribution[] = [
  {
    id: "spatie-flare-client-php-pr-103",
    repository: "spatie/flare-client-php",
    pullRequest: "PR #103",
    contributionType: "Bug Fix & Regression Tests",
    status: "Merged",
    description:
      "Improved configuration forwarding for the ViewRecorder and added regression tests to ensure the configured maximum item count is respected, including explicit null values.",
    url: "https://github.com/spatie/flare-client-php/pull/103",
  },
];
