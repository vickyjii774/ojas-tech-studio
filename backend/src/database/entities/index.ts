import { AdminUser } from "./admin-user.entity";
import { Service } from "./service.entity";
import { Project } from "./project.entity";
import { Testimonial } from "./testimonial.entity";
import { Insight } from "./insight.entity";
import { TeamMember } from "./team-member.entity";
import { Inquiry, type InquiryReply, type InquiryStatus } from "./inquiry.entity";
import { OutboundEmail } from "./outbound-email.entity";
import { SiteSetting } from "./site-setting.entity";

export {
  AdminUser,
  Service,
  Project,
  Testimonial,
  Insight,
  TeamMember,
  Inquiry,
  OutboundEmail,
  SiteSetting,
  type InquiryReply,
  type InquiryStatus,
};

export const ALL_ENTITIES = [
  AdminUser,
  Service,
  Project,
  Testimonial,
  Insight,
  TeamMember,
  Inquiry,
  OutboundEmail,
  SiteSetting,
];
