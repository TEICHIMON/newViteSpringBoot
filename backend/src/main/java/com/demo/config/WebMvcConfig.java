package com.demo.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;

/**
 * Serves static files from classpath:/static/ and handles SPA fallback routing.
 *
 * Each module (public, admin, mobile) is a React SPA. Deep links like
 * /admin/dashboard must be forwarded to the module's index.html so that
 * React Router can handle client-side navigation.
 *
 * Spring Boot's default ResourceHttpRequestHandler already serves
 * index.html when the path matches a directory, but for unknown sub-paths
 * we need an explicit forward.
 */
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        // Root redirect to public module
        registry.addRedirectViewController("/", "/public/");
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new SpaFallbackInterceptor());
    }

    /**
     * For paths under /public/**, /admin/**, /mobile/** that don't match
     * a static file, forward to the module's index.html.
     */
    static class SpaFallbackInterceptor implements HandlerInterceptor {

        private static final String[] MODULES = {"public", "admin", "mobile"};

        @Override
        public boolean preHandle(HttpServletRequest request,
                                  HttpServletResponse response,
                                  Object handler) throws Exception {
            String path = request.getRequestURI();

            for (String module : MODULES) {
                String prefix = "/" + module + "/";
                if (path.startsWith(prefix) && !path.contains(".")) {
                    // No file extension → SPA route → forward to index.html
                    request.getRequestDispatcher("/" + module + "/index.html")
                           .forward(request, response);
                    return false;
                }
            }
            return true;
        }
    }
}
