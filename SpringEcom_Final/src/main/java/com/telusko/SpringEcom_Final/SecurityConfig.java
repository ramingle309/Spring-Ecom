//////package com.telusko.SpringEcom_Final;
//////
//////import org.springframework.context.annotation.Bean;
//////import org.springframework.context.annotation.Configuration;
//////import org.springframework.security.config.Customizer;
//////import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//////import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
//////import org.springframework.security.web.SecurityFilterChain;
//////import org.springframework.web.servlet.config.annotation.CorsRegistry;
//////import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
//////
//////@Configuration
//////@EnableWebSecurity
//////public class SecurityConfig {
//////
//////    @Bean
//////    public SecurityFilterChain defaultSecurityFilterChain(HttpSecurity http) throws Exception {
//////        http
//////                .csrf(csrf -> csrf.disable())
//////                .cors(Customizer.withDefaults())
//////                .authorizeHttpRequests(auth -> auth
//////                        // allow product APIs without login
//////                        .requestMatchers("/api/products/**", "/api/product/**", "/api/**").permitAll()
//////                        .requestMatchers("/", "/login/**", "/error", "/user").permitAll()
//////                        .anyRequest().authenticated()
//////                )
//////                .oauth2Login(oauth2 -> oauth2
//////                        .loginPage("http://localhost:5173/login")
//////                        .defaultSuccessUrl("http://localhost:5173/", true)
//////
//////                );
//////
//////        return http.build();
//////    }
//////
////////    @Bean
////////    public SecurityFilterChain defaultSecurityFilterChain(HttpSecurity http) throws Exception {
////////        http
////////                .csrf(csrf -> csrf.disable())
////////                .cors(Customizer.withDefaults())
////////                .authorizeHttpRequests(auth -> auth
////////                        // allow React login page and error page
////////                        .requestMatchers("/login/**", "/error").permitAll()
////////                        // everything else needs authentication
////////                        .anyRequest().authenticated()
////////                )
////////                .oauth2Login(oauth2 -> oauth2
////////                        .loginPage("http://localhost:5173/login")   // custom login page in React
////////                        .defaultSuccessUrl("http://localhost:5173/", true) // after OAuth success → home
////////                );
////////
////////        return http.build();
////////    }
//////
//////
//////
//////
//////    @Bean
//////    public WebMvcConfigurer corsConfigurer() {
//////        return new WebMvcConfigurer() {
//////            @Override
//////            public void addCorsMappings(CorsRegistry registry) {
//////                registry.addMapping("/**")
//////                        .allowedOrigins("http://localhost:5173")
//////                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
//////                        .allowCredentials(true);
//////            }
//////        };
//////    }
//////
//////
//////}
////
////
////package com.telusko.SpringEcom_Final;
////
////import org.springframework.context.annotation.Bean;
////import org.springframework.context.annotation.Configuration;
////import org.springframework.security.config.Customizer;
////import org.springframework.security.config.annotation.web.builders.HttpSecurity;
////import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
////import org.springframework.security.web.SecurityFilterChain;
////import org.springframework.web.servlet.config.annotation.CorsRegistry;
////import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
////
////@Configuration
////@EnableWebSecurity
////public class SecurityConfig {
////
////    @Bean
////    public SecurityFilterChain defaultSecurityFilterChain(HttpSecurity http) throws Exception {
////        http
////                .csrf(csrf -> csrf.disable())
////                .cors(Customizer.withDefaults())
////                .authorizeHttpRequests(auth -> auth
////                        // Allow public APIs
////                        .requestMatchers("/api/products/**", "/api/product/**").permitAll()
////                        // Allow login page and error page
////                        .requestMatchers("/login/**", "/error").permitAll()
////                        // Everything else requires authentication
////                        .anyRequest().authenticated()
////                )
////                .oauth2Login(oauth2 -> oauth2
////                        // React login page
////                        .loginPage("http://localhost:5173/login")
////                        // After successful login → redirect to home
////                        .defaultSuccessUrl("http://localhost:5173/", false) // <--- set 'false' to respect previous page
////                );
////
////        return http.build();
////    }
////
////    @Bean
////    public WebMvcConfigurer corsConfigurer() {
////        return new WebMvcConfigurer() {
////            @Override
////            public void addCorsMappings(CorsRegistry registry) {
////                registry.addMapping("/**")
////                        .allowedOrigins("http://localhost:5173")
////                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
////                        .allowCredentials(true);
////            }
////        };
////    }
////}
//
//package com.telusko.SpringEcom_Final;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.security.config.Customizer;
//import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
//import org.springframework.security.web.SecurityFilterChain;
//import org.springframework.web.servlet.config.annotation.CorsRegistry;
//import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
//
//@Configuration
//@EnableWebSecurity
//public class SecurityConfig {
//
//    @Bean
//    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//        http
//                .cors(Customizer.withDefaults())
//                .csrf(csrf -> csrf.disable())
//                .authorizeHttpRequests(auth -> auth
//                        .requestMatchers("/api/**").permitAll()  // allow API calls without login
//                        .anyRequest().authenticated()
//                )
//                .oauth2Login(oauth2 -> oauth2
//                        // Do NOT set loginPage to frontend URL
//                        .defaultSuccessUrl("http://localhost:5173/", true) // redirect to frontend after OAuth2 login
//                );
//
//        return http.build();
//    }
//
//    @Bean
//    public WebMvcConfigurer corsConfigurer() {
//        return new WebMvcConfigurer() {
//            @Override
//            public void addCorsMappings(CorsRegistry registry) {
//                registry.addMapping("/**")
//                        .allowedOrigins("http://localhost:5173")
//                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
//                        .allowCredentials(true);
//            }
//        };
//    }
//}


package com.telusko.SpringEcom_Final;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/**").permitAll()
                        .anyRequest().authenticated()
                )
                .oauth2Login(oauth2 -> oauth2
                        // Redirect to frontend after OAuth2 login
                        .defaultSuccessUrl("http://localhost:5173/", true)
                );

        return http.build();
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:5173")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowCredentials(true);
            }
        };
    }
}
