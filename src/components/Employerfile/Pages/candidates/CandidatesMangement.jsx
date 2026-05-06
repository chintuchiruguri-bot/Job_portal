import React from 'react';
import { useParams } from 'react-router-dom';
import JobCandidatesManagement from '../../employer/CandidatesMangement/CandidatesMangement';

export default function CandidatesMangement() {
  const { jobId } = useParams();

  // Render the full JobCandidatesManagement UI (already exported as default)
  // Pass jobId as prop in case the advanced component eventually uses it.
  return (
    <JobCandidatesManagement jobId={jobId} />
  );
}
