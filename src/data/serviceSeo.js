import {
  carportFAQs,
  demolitionFAQs,
  excavationFAQs,
  glassroomFAQs,
  maintenanceFAQs,
  pergolaFAQs,
  remodelingFAQs,
  waterproofingFAQs,
} from "./faqs";
import {
  carportServiceSchema,
  demolitionServiceSchema,
  excavationServiceSchema,
  glassAluminiumServiceSchema,
  glassroomsServiceSchema,
  maintenanceServiceSchema,
  pergolaServiceSchema,
  remodelingServiceSchema,
  waterproofingServiceSchema,
} from "./schemas";

export const SERVICE_FAQS = {
  pergolas: pergolaFAQs,
  carports: carportFAQs,
  remodeling: remodelingFAQs,
  excavation: excavationFAQs,
  demolition: demolitionFAQs,
  glassrooms: glassroomFAQs,
  waterproofing: waterproofingFAQs,
  maintenance: maintenanceFAQs,
};

export const SERVICE_SCHEMAS = {
  pergolas: pergolaServiceSchema,
  carports: carportServiceSchema,
  remodeling: remodelingServiceSchema,
  excavation: excavationServiceSchema,
  demolition: demolitionServiceSchema,
  glassrooms: glassroomsServiceSchema,
  "glass-aluminium": glassAluminiumServiceSchema,
  waterproofing: waterproofingServiceSchema,
  maintenance: maintenanceServiceSchema,
};
