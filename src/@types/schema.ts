import { Schema } from "../../amplify//data/resource";

type ComparisonOperator =
  | 'eq'           // Equal
  | 'ne'           // Not Equal
  | 'le'           // Less Than or Equal
  | 'lt'           // Less Than
  | 'ge'           // Greater Than or Equal
  | 'gt'           // Greater Than
  | 'contains'     // Contains
  | 'not_contains' // Does Not Contain
  | 'begins_with'  // Begins With
  | 'between'      // Between
  | 'in';          // In

type FieldCondition = { [operator in ComparisonOperator]?: any };

interface FieldFilterCondition {
  [field: string]: FieldCondition | undefined;
}

interface LogicFilterCondition {
  and?: FilterCondition[];
  or?: FilterCondition[];
  not?: FilterCondition;
}

type FilterCondition = FieldFilterCondition | LogicFilterCondition;

export interface ListOptions {
  filter?: FilterCondition;
  limit?: number;
  nextToken?: string;
  sortDirection?: 'ASC' | 'DESC';
}

export enum EventStatus {
  DRAFT = 'DRAFT',
  UPCOMING = 'UPCOMING',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED'
}

export enum EventTypes {
  WORKSHOPS = 'WORKSHOPS',
  WEBINARS = 'WEBINARS',
  CONFERENCES = 'CONFERENCES',
  SEMINARS = 'SEMINARS',
  MEETUPS = 'MEETUPS'
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
  UNKNOWN = 'UNKNOWN'
}

export enum NotificationType {
  GENERAL = 'GENERAL',
  PERSONAL = 'PERSONAL',
  PROMOTIONAL = 'PROMOTIONAL',
  UPDATE = 'UPDATE',
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum ReminderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  SKIPPED = 'SKIPPED',
}

export enum RepeatType {
  NONE = 'NONE',
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  CUSTOM = 'CUSTOM',
}

export enum RatedItemType {
  BUSINESS = 'BUSINESS',
  PROFESSIONAL = 'PROFESSIONAL',
  RESOURCE = 'RESOURCE'
}

export enum RemindedItemType {
  BUSINESS = 'BUSINESS',
  PROFESSIONAL = 'PROFESSIONAL',
  RESOURCE = 'RESOURCE'
}

export enum NotificationRelatedItemType {
  ORDER = 'ORDER',
  BUSINESS = 'BUSINESS',
  PROFESSIONAL = 'PROFESSIONAL',
  RESOURCE = 'RESOURCE',
  ARTICLE = 'ARTICLE',
  OTHER = 'OTHER',
}

export enum LikedItemType {
  BUSINESS = 'BUSINESS',
  ARTICLE = 'ARTICLE',
  RESOURCE = 'RESOURCE'
}

export enum ViewedItemType {
  BUSINESS = 'BUSINESS',
  PROFESSIONAL = 'PROFESSIONAL',
  ARTICLE = 'ARTICLE',
  RESOURCE = 'RESOURCE'
}

export enum BusinessStaffRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  EMPLOYEE = 'EMPLOYEE',
}

export enum MessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  DOCUMENT = 'DOCUMENT',
}

export enum MessageStatus {
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  READ = 'READ',
  FAILED = 'FAILED',
  RECALLED = 'RECALLED',
}

export enum MessageMediaType {
  IMAGE = 'IMAGE',
  DOCUMENT = 'DOCUMENT',
}

export interface ArticleSearchBody {
  title: string
  author: string
  tags: string[]
  summary: string
  content: string[]
  image: string
  articleCategories: string[]
};

export enum OrderStatus {
  PENDING = 'PENDING',
  FULFILLED = 'FULFILLED',
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED'
}

export enum InvoiceStatus {
  PAID = 'PAID',
  UNPAID = 'UNPAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

export enum PaymentTermsType {
  NET_1 = 'NET_1',
  NET_7 = 'NET_7',
  NET_30 = 'NET_30',
}

export enum PaymentMethodType {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  MOBILE_PAYMENT = 'MOBILE_PAYMENT',
}

export enum CardBrand {
  MASTERCARD = 'MASTERCARD',
  VISA = 'VISA',
}

export enum MobileProviderName {
  M_PESA = 'M_PESA',
  E_MOLA = 'E_MOLA',
  M_KESH = 'M_KESH',
}

export enum ResourceItemStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  EXPIRED = 'EXPIRED',
  FAILED = 'FAILED',
  SUSPENDED = 'SUSPENDED',
}

export enum AddressOwnerType {
  BUSINESS = 'BUSINESS',
  EVENT = 'EVENT',
  USER = 'USER'
};

export enum EventRegistrationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  CHECKED_IN = 'CHECKED_IN',
  NO_SHOW = 'NO_SHOW',
  EXPIRED = 'EXPIRED',
}

export enum ConversationParticipantRole {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  MEMBER = 'MEMBER',
}

export enum UserRole {
  ADMIN = 'ADMIN',
  PROFESSIONAL = 'PROFESSIONAL',
  SUBSCRIBER = 'SUBSCRIBER',
}

export enum ArticleStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED'
}

export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO'
}

export interface ProfessionalSearchBody {
  professionalRegistrationNumber: string;
  name: string;
  bio: string;
  profession: string;
  contactEmail: string;
  contactPhone: string;
  skills: string[];
  availableForWork: boolean;
  image: string;
}

export interface ResourceSearchBody {
  categories: string[];
  subCategories: string[];
  authorName: string;
  title: string;
  description: string;
  image: string;
  isPublished: boolean;
  likes: number;
}

export interface BusinessSearchBody {
  categories: string[];
  subCategories: string[];
  businessRegistrationNumber: string;
  uniqueTaxIdentificationNumber: string;
  name: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  image: string;
}

export interface EventSearchBody {
  title: string;
  description: string;
  type: EventTypes
  tags: string[];
  isVirtual: boolean
  location: string
  ticketsAvailable: number
  organizerName: string
  image: string
}

type UserSchema = Schema['user']['type'];
export interface User extends UserSchema {
  user: any;
  role: UserRole
  gender: Gender
};

type ArticleSchema = Schema['article']['type'];
export interface Article extends ArticleSchema {
  status: ArticleStatus
};

type ContentBlockSchema = Schema['contentBlock']['type'];
export interface ContentBlock extends ContentBlockSchema { };

type MediaSchema = Schema['media']['type'];
export interface Media extends MediaSchema {
  type: MediaType
};

type CategorySchema = Schema['category']['type'];
export interface Category extends CategorySchema { };

type ArticleCategorySchema = Schema['articleCategory']['type'];
export interface ArticleCategory extends ArticleCategorySchema { };

type BusinessCategorySchema = Schema['businessCategory']['type'];
export interface BusinessCategory extends BusinessCategorySchema { };

type ResourceCategorySchema = Schema['resourceCategory']['type'];
export interface ResourceCategory extends ResourceCategorySchema { };

type AddressSchema = Schema['address']['type'];
export interface Address extends AddressSchema { };

type ProfessionalSchema = Schema['professional']['type'];
export interface Professional extends ProfessionalSchema { };

type CareerSchema = Schema['career']['type'];
export interface Career extends CareerSchema { };

type EducationSchema = Schema['education']['type'];
export interface Education extends EducationSchema { };

type ProjectSchema = Schema['project']['type'];
export interface Project extends ProjectSchema { };

type CertificationSchema = Schema['certification']['type'];
export interface Certification extends CertificationSchema { };

type BusinessSchema = Schema['business']['type'];
export interface Business extends BusinessSchema { };

type BusinessStaffSchema = Schema['businessStaff']['type'];
export interface BusinessStaff extends BusinessStaffSchema {
  role: BusinessStaffRole
};

type LicenseSchema = Schema['license']['type'];
export interface License extends LicenseSchema { };

type BusinessOpeningHourSchema = Schema['businessOpeningHour']['type'];
export interface BusinessOpeningHour extends BusinessOpeningHourSchema { };

type BusinessRegularOpeningHourSchema = Schema['businessRegularOpeningHour']['type'];
export interface BusinessRegularOpeningHour extends BusinessRegularOpeningHourSchema { };

type BusinessSpecialOpeningHourSchema = Schema['businessSpecialOpeningHour']['type'];
export interface BusinessSpecialOpeningHour extends BusinessSpecialOpeningHourSchema { };

type EventSchema = Schema['event']['type'];
export interface Event extends EventSchema {
  type: EventTypes
  status: EventStatus
};

type EventRegistrationSchema = Schema['eventRegistration']['type'];
export interface EventRegistration extends EventRegistrationSchema {
  status: EventRegistrationStatus;
};

type ResourceSchema = Schema['resource']['type'];
export interface Resource extends ResourceSchema { };

type LikeSchema = Schema['like']['type'];
export interface Like extends LikeSchema {
  likedItemType: LikedItemType
};

type ViewSchema = Schema['view']['type'];
export interface View extends ViewSchema {
  viewedItemType: ViewedItemType
};

type RatingSchema = Schema['rating']['type'];
export interface Rating extends RatingSchema {
  ratedType: RatedItemType
};

type ReminderSchema = Schema['reminder']['type'];
export interface Reminder extends ReminderSchema {
  remindedItemType: RemindedItemType
  status: ReminderStatus
  repeat: RepeatType
};

type NotificationSchema = Schema['notification']['type'];
export interface Notification extends NotificationSchema {
  type: NotificationType
  priority: Priority
  payload: {
    href?: string
  },
  relatedItemType: NotificationRelatedItemType
};

export enum CategoryType {
  ARTICLE = 'ARTICLE',
  BUSINESS = 'BUSINESS',
  EVENT = 'EVENT',
  RESOURCE = 'RESOURCE',
}

// type ConversationParticipantSchema = Schema['conversationParticipant']['type'];
// export interface ConversationParticipant extends ConversationParticipantSchema { };

// type ConversationSchema = Schema['conversation']['type'];
// export interface Conversation extends ConversationSchema { };

// type ChatMessageSchema = Schema['chatMessage']['type'];
// export interface ChatMessage extends ChatMessageSchema {
//   messageType: MessageType
//   status: MessageStatus
//   mediaType: MessageMediaType
// };

// type ChatMessageRecipientSchema = Schema['chatMessageRecipient']['type'];
// export interface ChatMessageRecipient extends ChatMessageRecipientSchema { };

// type PinnedMessageSchema = Schema['pinnedMessage']['type'];
// export interface PinnedMessage extends PinnedMessageSchema { };

type ResourceOrderItemSchema = Schema['resourceOrderItem']['type'];
export interface ResourceOrderItem extends ResourceOrderItemSchema {
  status: ResourceItemStatus;
};

type EventOrderSchema = Schema['eventOrder']['type'];
export interface EventOrder extends EventOrderSchema {
  status: OrderStatus;
};

type ResourceOrderSchema = Schema['resourceOrder']['type'];
export interface ResourceOrder extends ResourceOrderSchema {
  status: OrderStatus;
};

type PaymentMethodSchema = Schema['paymentMethod']['type'];
export interface PaymentMethod extends PaymentMethodSchema {
  type: PaymentMethodType;
  cardDetails: {
    cardBrand: CardBrand;
    lastFourDigits: string;
  };
  mobileDetails: {
    mobileNumber: string;
    mobileProviderName: MobileProviderName;
  }
};

type InvoiceSchema = Schema['invoice']['type'];
export interface Invoice extends InvoiceSchema {
  paymentMethodType: PaymentMethodType;
  paymentTerms: PaymentTermsType;
  status: InvoiceStatus;
};