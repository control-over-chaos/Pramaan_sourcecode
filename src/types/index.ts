export type UserRole =
  | 'institution'
  | 'scrutiny_officer'
  | 'verification_officer'
  | 'inspection_officer'
  | 'approving_authority'
  | 'admin';

export interface UserRoleInfo {
  role: UserRole;
  title: string;
  department: string;
  badge: string;
  description: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  designation: string;
  department: string;
  organization: string;
  employeeId: string;
  avatarInitials: string;
  assignedRegion: string;
  lastLogin: string;
}

export type ApplicationCategory =
  | 'Extension of Approval (EoA)'
  | 'New Institution'
  | 'Intake Enhancement'
  | 'Course Addition'
  | 'Closure / Merger';

export type AttentionPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL REVIEW';

export type VerificationStatus =
  | 'Pending Review'
  | 'Under Scrutiny'
  | 'Source Verification'
  | 'Inspection Suggested'
  | 'Deficiency Issued'
  | 'Compliance Cleared'
  | 'Verified';

export type DocumentCategory =
  | 'Fire Safety Certificate'
  | 'Building Safety Certificate'
  | 'Land Document'
  | 'Affidavit'
  | 'NOC'
  | 'Accreditation Certificate'
  | 'Faculty Document'
  | 'Occupancy Certificate'
  | 'University Affiliation'
  | 'Financial Document'
  | 'Previous EoA'
  | 'Infrastructure Certificate';

export type DocVerificationStatus =
  | 'VERIFIED'
  | 'MISMATCH DETECTED'
  | 'EXPIRED'
  | 'VERIFICATION PENDING'
  | 'SOURCE UNAVAILABLE'
  | 'MANUAL REVIEW REQUIRED';

export interface ExtractedField {
  label: string;
  value: string;
  confidence: number;
  verified: boolean;
}

export interface DocumentItem {
  id: string;
  applicationId: string;
  category: DocumentCategory;
  fileName: string;
  fileFormat: 'PDF' | 'JPG' | 'PNG';
  fileSize: string;
  uploadDate: string;
  certificateNumber?: string;
  issuingAuthority?: string;
  issueDate?: string;
  expiryDate?: string;
  extractionConfidence: number;
  verificationStatus: DocVerificationStatus;
  verificationSource:
    | 'Authorized Issuing Authority API'
    | 'DigiLocker'
    | 'QR Code Verification'
    | 'Digital Signature'
    | 'AICTE Historic Master'
    | 'National Academic Depository'
    | 'Pending';
  verificationTimestamp?: string;
  sourceDetails?: string;
  extractedFields: ExtractedField[];
  anomalyFlag?: {
    type: string;
    confidence: number;
    reason: string;
    recommendation: string;
    details?: string;
  };
  duplicateFlag?: {
    similarity: number;
    relatedApplicationId: string;
    matchingCriteria: string[];
  };
}

export interface CrossVerificationItem {
  id: string;
  applicationId: string;
  fieldName: string;
  currentApplicationValue: string | number;
  uploadedDocumentValue: string | number;
  previousAicteRecordValue: string | number;
  result: 'MATCH' | 'MISMATCH DETECTED' | 'UNVERIFIABLE';
  explanation: string;
  recommendation: string;
  severity: 'Low' | 'Medium' | 'High';
}

export interface ComplianceRule {
  id: string;
  ruleName: string;
  applicationCategory: string;
  documentRequired: string;
  condition: string;
  validationType: 'Automated' | 'Hybrid' | 'Manual Inspection';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  effectiveFrom: string;
  effectiveUntil: string;
  autoCheck: boolean;
  manualReviewCondition: string;
  status?: 'PASS' | 'FAIL' | 'REVIEW' | 'NOT APPLICABLE';
  submittedEvidence?: string;
  expectedCondition?: string;
  action?: string;
  isCustom?: boolean;
}

export interface AnomalyFinding {
  id: string;
  applicationId: string;
  institutionName: string;
  documentCategory: DocumentCategory;
  certificateNumber?: string;
  anomalyType:
    | 'QR Payload Mismatch'
    | 'Duplicate Across Applications'
    | 'Font/Text Alteration Indicator'
    | 'Date Sequence Inconsistency'
    | 'Digital Signature Invalid'
    | 'Metadata Discrepancy';
  confidence: number;
  reason: string;
  submittedValue: string;
  expectedOrCounterValue: string;
  recommendation: string;
  status: 'Active' | 'Investigating' | 'Officer Resolved';
}

export interface InfrastructureEvidence {
  id: string;
  applicationId: string;
  facilityType:
    | 'Computer Laboratory'
    | 'Mechanical Workshop'
    | 'Central Library'
    | 'Classroom Block'
    | 'Floor Plan & Total Area'
    | 'Chemistry & Physics Lab';
  claimText: string;
  claimedQuantityOrArea: string;
  evidenceCount: number;
  evidenceType: 'Photos' | 'Video' | 'Floor Plan DWG/PDF' | 'Certificate';
  aiObservation: string;
  status: 'VERIFIED' | 'REVIEW REQUIRED' | 'ADDITIONAL EVIDENCE RECOMMENDED';
  configuredRequirement: string;
  potentialGap?: string;
  recommendation: string;
}

export interface Application {
  id: string; // e.g. APP-2026-1042
  institutionId: string;
  institutionName: string;
  aicteId: string; // e.g. 1-3829104811
  category: ApplicationCategory;
  state: string;
  submissionDate: string;
  validationProgress: number; // percentage
  complianceScore: number;
  verificationStatus: VerificationStatus;
  attentionLevel: AttentionPriority;
  attentionReasons: string[];
  assignedOfficer: string;
  currentApprovalStatus: string;
  // Stats
  documentsSubmittedCount: number;
  documentsRequiredCount: number;
  documentsVerifiedCount: number;
  pendingVerificationCount: number;
  expiredDocumentsCount: number;
  crossRecordMismatchesCount: number;
  potentialAnomaliesCount: number;
  complianceIssuesCount: number;
  inspectionRecommended: boolean;
  humanReviewRequired: boolean;
}

export interface Institution {
  id: string;
  name: string;
  aicteId: string;
  state: string;
  city: string;
  establishedYear: number;
  currentApprovalStatus: string;
  programmes: string[];
  intakeTotal: number;
  facultyTotal: number;
  address: string;
  previousApplications: {
    year: number;
    category: string;
    outcome: string;
    eoaLetterRef: string;
  }[];
  complianceHistory: {
    year: number;
    deficienciesFound: number;
    resolved: boolean;
    notes: string;
  }[];
  inspectionHistory: {
    date: string;
    type: string;
    leadInspector: string;
    recommendation: string;
  }[];
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  applicationId?: string;
  institutionName?: string;
  userOrSystem: string;
  role: string;
  action: string;
  result: string;
  reference: string;
}

export interface NotificationItem {
  id: string;
  timestamp: string;
  priority: 'High' | 'Medium' | 'Action Required' | 'Inspection';
  title: string;
  message: string;
  applicationId?: string;
  institutionName?: string;
  read: boolean;
}

export interface RectificationNotice {
  id: string;
  applicationId: string;
  institutionName: string;
  issueTitle: string;
  issueDescription: string;
  requiredAction: string;
  dateIssued: string;
  status: 'Action Pending' | 'Submitted - Under Revalidation' | 'Resolved';
  replacementDocumentUploaded?: string;
  explanationSubmitted?: string;
}

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface OfficerTask {
  id: string;
  title: string;
  applicationId: string;
  institutionName: string;
  category: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  createdDate: string;
  targetView: string;
  actionType: 'Document Scrutiny' | 'Source Verification' | 'Discrepancy Review' | 'EVC Recommendation' | 'Deficiency Dispatch';
  summary: string;
}

export type OfficerNoteType =
  | 'Internal Scrutiny Note'
  | 'Clarification Request Note'
  | 'Inspection Justification'
  | 'Legal / Regulatory Observation';

export interface OfficerNote {
  id: string;
  applicationId: string;
  authorName: string;
  authorRole: string;
  timestamp: string;
  noteText: string;
  noteType: OfficerNoteType;
}

export interface SavedCaseProgress {
  applicationId: string;
  institutionName: string;
  currentStage: string;
  savedAt: string;
  lastActiveView: string;
}

export interface ApplicationListFilters {
  searchQuery: string;
  category: string;
  state: string;
  status: string;
  priority: string;
  inspectionOnly: boolean;
  sortField: 'id' | 'submissionDate' | 'progress' | 'score';
  sortAsc: boolean;
}

export interface GlobalSearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: 'application' | 'institution' | 'document' | 'anomaly' | 'task';
  targetView: string;
  applicationId?: string;
}

