import {
  carportFAQs,
  constructionFAQs,
  demolitionFAQs,
  excavationFAQs,
  glassroomFAQs,
  maintenanceFAQs,
  pergolaFAQs,
  waterproofingFAQs,
} from "./faqs";
import {
  carportServiceSchema,
  constructionServiceSchema,
  demolitionServiceSchema,
  excavationServiceSchema,
  glassAluminiumServiceSchema,
  glassroomsServiceSchema,
  maintenanceServiceSchema,
  pergolaServiceSchema,
  waterproofingServiceSchema,
} from "./schemas";

export const SERVICE_FAQS = {
  pergolas: pergolaFAQs,
  carports: carportFAQs,
  construction: constructionFAQs,
  excavation: excavationFAQs,
  demolition: demolitionFAQs,
  glassrooms: glassroomFAQs,
  waterproofing: waterproofingFAQs,
  maintenance: maintenanceFAQs,
};

export const SERVICE_SCHEMAS = {
  pergolas: pergolaServiceSchema,
  carports: carportServiceSchema,
  construction: constructionServiceSchema,
  excavation: excavationServiceSchema,
  demolition: demolitionServiceSchema,
  glassrooms: glassroomsServiceSchema,
  "glass-aluminium": glassAluminiumServiceSchema,
  waterproofing: waterproofingServiceSchema,
  maintenance: maintenanceServiceSchema,
};
