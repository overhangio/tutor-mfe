import { EnvironmentTypes, SiteConfig, footerApp, headerApp, shellApp } from '@openedx/frontend-base';
import customApp from './src/customApp';
import { addApp, addExternalRoute } from './src/utils';

{% if get_frontend_app("admin-console") %}
import { adminConsoleApp } from '@openedx/frontend-app-admin-console';
{% endif %}

{% if get_frontend_app("authn") %}
import { authnApp } from '@openedx/frontend-app-authn';
{% endif %}

{% if get_frontend_app("learner-dashboard") %}
import { learnerDashboardApp } from '@openedx/frontend-app-learner-dashboard';
{% endif %}

{% if get_frontend_app("instructor-dashboard") %}
import { instructorDashboardApp } from '@openedx/frontend-app-instructor-dashboard';
{% endif %}

{% if get_frontend_app("notifications") %}
import { notificationsApp } from '@openedx/frontend-app-notifications';
{% endif %}

{% if get_frontend_app("catalog") %}
import { catalogApp } from '@openedx/frontend-app-catalog';
{% endif %}

{% if get_frontend_app("gradebook") %}
import { gradebookApp } from '@openedx/frontend-app-gradebook';
{% endif %}

{% if get_frontend_app("account") %}
import { accountApp } from '@openedx/frontend-app-account';
{% endif %}

{% if get_frontend_app("profile") %}
import { profileApp } from '@openedx/frontend-app-profile';
{% endif %}

{% if get_frontend_app("learning") %}
import { learningApp } from '@openedx/frontend-app-learning';
{% endif %}

{% if get_frontend_app("communications") %}
import { communicationsApp } from '@openedx/frontend-app-communications';
{% endif %}

{% if get_frontend_app("discussions") %}
import { discussionsApp } from '@openedx/frontend-app-discussions';
{% endif %}

{% if get_frontend_app("ora-grading") %}
import { oraGradingApp } from '@openedx/frontend-app-ora-grading';
{% endif %}

{% if get_frontend_app("authoring") %}
import { authoringApp } from '@openedx/frontend-app-authoring';
{% endif %}

{% if get_frontend_compat_mfes() %}
import {
  createLegacyPluginApp,
  defaultRouteMap,
  defaultSlotMap,
  defaultWidgetMap,
} from '@openedx/frontend-base-compat';
{%- for mfe in iter_frontend_compat_mfes() %}
import {{ camelize_mfe_name(mfe) }}EnvConfig from './src/env.config.{{ mfe }}.jsx';
{%- endfor %}

const routeMap = { ...defaultRouteMap, ...{{ get_frontend_route_compat_map() | tojson }} };
const slotMap = { ...defaultSlotMap, ...{{ get_frontend_slot_compat_map() | tojson }} };
const widgetMap = { ...defaultWidgetMap, ...{{ get_frontend_widget_compat_map() | tojson }} };
{% endif %}

{{ patch("mfe-site-config-imports") }}
{{ patch("mfe-site-config-imports-development") }}

import '@openedx/frontend-base/shell/style';
import '@edx/brand/core.min.css';
import '@edx/brand/light.min.css';
// Emitted as /favicon.ico (see frontend-base's file-loader rule), linked from public/index.html.
import '@edx/brand/favicon.ico';

const siteConfig: SiteConfig = {
  siteId: 'tutor-site',
  siteName: {{ PLATFORM_NAME | tojson }},
  baseUrl: '{{ "https" if ENABLE_HTTPS else "http" }}://{{ MFE_HOST }}:{{ MFE_SITE_PORT }}',
  cmsBaseUrl: '{{ "https" if ENABLE_HTTPS else "http" }}://{{ CMS_HOST }}:8001',
  lmsBaseUrl: '{{ "https" if ENABLE_HTTPS else "http" }}://{{ LMS_HOST }}:8000',
  loginUrl: '{{ "https" if ENABLE_HTTPS else "http" }}://{{ LMS_HOST }}:8000/login',
  logoutUrl: '{{ "https" if ENABLE_HTTPS else "http" }}://{{ LMS_HOST }}:8000/logout',

  environment: EnvironmentTypes.DEVELOPMENT,
  apps: [
    shellApp,
    headerApp,
    footerApp,
    customApp,
  ],
  externalRoutes: [],

  runtimeConfigJsonUrl: '/api/frontend_site_config/v1/',
  accessTokenCookieName: 'edx-jwt-cookie-header-payload',
};

{% if get_frontend_app("admin-console") %}
addApp(siteConfig, adminConsoleApp);
{% endif %}

{% if get_frontend_app("authn") %}
addApp(siteConfig, authnApp);
{% endif %}

{% if get_frontend_app("learner-dashboard") %}
addApp(siteConfig, learnerDashboardApp);
{% endif %}

{% if get_frontend_app("instructor-dashboard") %}
addApp(siteConfig, instructorDashboardApp);
{% endif %}

{% if get_frontend_app("notifications") %}
addApp(siteConfig, notificationsApp);
{% endif %}

{% if get_frontend_app("catalog") %}
addApp(siteConfig, catalogApp);
{% endif %}

{% if get_frontend_app("gradebook") %}
addApp(siteConfig, gradebookApp);
{% endif %}

{% if get_frontend_app("account") %}
addApp(siteConfig, accountApp);
{% endif %}

{% if get_frontend_app("profile") %}
addApp(siteConfig, profileApp);
{% endif %}

{% if get_frontend_app("learning") %}
addApp(siteConfig, learningApp);
{% endif %}

{% if get_frontend_app("communications") %}
addApp(siteConfig, communicationsApp);
{% endif %}

{% if get_frontend_app("discussions") %}
addApp(siteConfig, discussionsApp);
{% endif %}

{% if get_frontend_app("ora-grading") %}
addApp(siteConfig, oraGradingApp);
{% endif %}

{% if get_frontend_app("authoring") %}
addApp(siteConfig, authoringApp);
{% endif %}

{%- for mfe in iter_frontend_compat_mfes() %}
addApp(siteConfig, createLegacyPluginApp({
  appId: 'io.edly.frontend.app.compat.{{ camelize_mfe_name(mfe) }}',
  envConfig: {{ camelize_mfe_name(mfe) }}EnvConfig,
  {%- if mfe != "all" %}
  mfeId: '{{ mfe }}',
  {%- endif %}
  routeMap,
  slotMap,
  widgetMap,
}));
{%- endfor %}

{{ patch("mfe-site-config") }}
{{ patch("mfe-site-config-development") }}

export default siteConfig;
