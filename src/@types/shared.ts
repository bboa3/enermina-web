import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { DocumentPickerAsset } from "expo-document-picker";
import { ImagePickerAsset } from "expo-image-picker";

export enum EnerminaService {
  RESOURCES = 'resources',
  COMPANY_PROFILE = 'company-profile',
  PROFESSIONAL_PROFILE = 'professional-profile',
  EVENTS = 'events',
}

export enum ImageType {
  WEBP = 'image/webp',
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  JPG = 'image/jpg'
}

export enum DocumentType {
  PDF = 'application/pdf'
}

export enum S3Folder {
  USERS = 'users',
  ARTICLES = 'articles',
  BUSINESSES = 'businesses',
  RESOURCES = 'resources'
}

export enum SearchIndexName {
  ARTICLES = 'articles',
  BUSINESSES = 'businesses',
  RESOURCES = 'resources',
  EVENTS = 'events',
  PROFESSIONALS = 'professionals'
}

export interface ProfileData {
  title: string;
  editUrl?: string;
  BottomSheetEditor?: React.ForwardRefExoticComponent<any & React.RefAttributes<BottomSheetModalMethods>>
  elements: Array<{ title: string; value: string }>;
}

export interface Profile {
  avatar: string;
  name: string;
  upcomingAppointments: number;
  consultationsHistory: number;
  data: ProfileData[];
}

export interface PhotoOrDocumentFile {
  fileType: ImageType | DocumentType;
  file: ImagePickerAsset | DocumentPickerAsset;
}

export enum SecureStorageKeys {
  REALM_ENCRYPTION_KEY = 'REALM_ENCRYPTION_KEY',
  ENVIRONMENT_DATA = 'ENVIRONMENT_DATA',
  ONBOARDING_COMPLETED = 'ONBOARDING_COMPLETED'
}

export interface SearchFilter {
  service: EnerminaService;
  categories: string[];
}

export interface SearchCategory {
  category: string;
  service: EnerminaService;
}

export interface SelectItem {
  label: string;
  value: string;
}