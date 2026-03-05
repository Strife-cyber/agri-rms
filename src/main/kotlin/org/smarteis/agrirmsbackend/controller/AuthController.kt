package org.smarteis.agrirmsbackend.controller

import org.smarteis.agrirmsbackend.dto.AuthResponse
import org.smarteis.agrirmsbackend.dto.LoginRequest
import org.smarteis.agrirmsbackend.dto.RegisterRequest
import org.smarteis.agrirmsbackend.dto.UserDto
import org.smarteis.agrirmsbackend.service.AuthService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api")
class AuthController(
    private val authService: AuthService
) {

    @PostMapping("/auth/login")
    fun login(@RequestBody request: LoginRequest): ResponseEntity<AuthResponse> {
        return ResponseEntity.ok(authService.login(request))
    }

    @PostMapping("/auth/register")
    fun register(@RequestBody request: RegisterRequest): ResponseEntity<AuthResponse> {
        return ResponseEntity.ok(authService.register(request))
    }

    @GetMapping("/users")
    fun getUsers(): ResponseEntity<List<UserDto>> {
        return ResponseEntity.ok(authService.getUsers())
    }
}
