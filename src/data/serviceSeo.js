import {
  carportFAQs,
  constructionFAQs,
  demolitionFAQs,
  dewateringFAQs,
  excavationFAQs,
  glassroomFAQs,
  maintenanceFAQs,
  pergolaFAQs,
  shoringFAQs,
  waterproofingFAQs,
} from "./faqs";
import {
  carportServiceSchema,
  constructionServiceSchema,
  demolitionServiceSchema,
  dewateringServiceSchema,
  excavationServiceSchema,
  glassAluminiumServiceSchema,
  glassroomsServiceSchema,
  maintenanceServiceSchema,
  pergolaServiceSchema,
  shoringServiceSchema,
  waterproofingServiceSchema,
} from "./schemas";

export const SERVICE_FAQS = {
  pergolas: pergolaFAQs,
  carports: carportFAQs,
  dewatering: dewateringFAQs,
  construction: constructionFAQs,
  shoring: shoringFAQs,
  excavation: excavationFAQs,
  demolition: demolitionFAQs,
  glassrooms: glassroomFAQs,
  waterproofing: waterproofingFAQs,
  maintenance: maintenanceFAQs,
};

export const SERVICE_SCHEMAS = {
  pergolas: pergolaServiceSchema,
  carports: carportServiceSchema,
  dewatering: dewateringServiceSchema,
  construction: constructionServiceSchema,
  shoring: shoringServiceSchema,
  excavation: excavationServiceSchema,
  demolition: demolitionServiceSchema,
  glassrooms: glassroomsServiceSchema,
  "glass-aluminium": glassAluminiumServiceSchema,
  waterproofing: waterproofingServiceSchema,
  maintenance: maintenanceServiceSchema,
};
