export interface SelectItem {
  label: string;
  value: string;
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

export enum VideoType {
  MP4 = 'video/mp4'
}

export enum MediaType {
  WEBP = 'image/webp',
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  JPG = 'image/jpg',
  PDF = 'application/pdf',
  MP4 = 'video/mp4'
}

export enum S3Folder {
  USERS = 'users',
  ARTICLES = 'articles',
  BUSINESSES = 'businesses',
  RESOURCES = 'resources'
}