package com.example.lab6;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class UserController {

 @PostMapping("/login")
 public String login() {
  return "Login Successful";
 }

 @GetMapping("/secure")
 public String secure() {
  return "Protected API Accessed";
 }
}
