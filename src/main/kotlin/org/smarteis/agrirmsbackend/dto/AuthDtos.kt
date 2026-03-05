package org.smarteis.agrirmsbackend.dto

import org.smarteis.agrirmsbackend.model.UserRole

data class RegisterRequest(
    val firstname: String,
    val lastname: String,
    val email: String,
    val password: String,
    val role: UserRole? = UserRole.OPERATOR,
    val farmId: Long? = null
)

data class LoginRequest(
    val email: String,
    val password: String
)

data class AuthResponse(
    val token: String,
    val user: UserDto
)

data class UserDto(
    val id: Long,
    val firstname: String,
    val lastname: String,
    val email: String,
    val role: String,
    val farmId: Long?
)
