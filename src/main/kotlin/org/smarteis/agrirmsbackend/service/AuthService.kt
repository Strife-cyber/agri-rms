package org.smarteis.agrirmsbackend.service

import org.smarteis.agrirmsbackend.dto.*
import org.smarteis.agrirmsbackend.model.User
import org.smarteis.agrirmsbackend.model.UserRole
import org.smarteis.agrirmsbackend.model.UserStatus
import org.smarteis.agrirmsbackend.repository.FarmRepository
import org.smarteis.agrirmsbackend.repository.UserRepository
import org.smarteis.agrirmsbackend.security.JwtService
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val farmRepository: FarmRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtService: JwtService,
    private val authenticationManager: AuthenticationManager
) {

    fun register(request: RegisterRequest): AuthResponse {
        val farm = request.farmId?.let { farmRepository.findById(it).orElse(null) }
        
        val user = User(
            firstname = request.firstname,
            lastname = request.lastname,
            email = request.email,
            password = passwordEncoder.encode(request.password) ?: throw RuntimeException("Password encoding failed"),
            role = request.role ?: UserRole.OPERATOR,
            farm = farm,
            status = UserStatus.ACTIVE
        )
        val savedUser = userRepository.save(user)
        val token = jwtService.generateToken(org.smarteis.agrirmsbackend.security.CustomUserDetails(savedUser))
        
        return AuthResponse(token, toDto(savedUser))
    }

    fun login(request: LoginRequest): AuthResponse {
        authenticationManager.authenticate(
            UsernamePasswordAuthenticationToken(request.email, request.password)
        )
        val user = userRepository.findByEmail(request.email) 
            ?: throw org.smarteis.agrirmsbackend.exception.ResourceNotFoundException("User not found")
            
        val token = jwtService.generateToken(org.smarteis.agrirmsbackend.security.CustomUserDetails(user))
        return AuthResponse(token, toDto(user))
    }

    fun getUsers(): List<UserDto> {
        return userRepository.findAll().map { toDto(it) }
    }
    
    private fun toDto(user: User): UserDto {
        return UserDto(
            id = user.id!!,
            firstname = user.firstname,
            lastname = user.lastname,
            email = user.email,
            role = user.role.name,
            farmId = user.farm?.id
        )
    }
}
