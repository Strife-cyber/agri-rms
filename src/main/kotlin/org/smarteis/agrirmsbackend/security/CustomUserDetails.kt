package org.smarteis.agrirmsbackend.security

import org.smarteis.agrirmsbackend.model.User
import org.springframework.security.core.GrantedAuthority
import org.springframework.security.core.authority.SimpleGrantedAuthority
import org.springframework.security.core.userdetails.UserDetails

class CustomUserDetails(val user: User) : UserDetails {
    override fun getAuthorities(): Collection<GrantedAuthority> {
        return listOf(SimpleGrantedAuthority("ROLE_${user.role.name.uppercase()}"))
    }

    override fun getPassword(): String = user.password
    override fun getUsername(): String = user.email

    override fun isAccountNonExpired(): Boolean = true
    override fun isAccountNonLocked(): Boolean = user.status.name.uppercase() == "ACTIVE"
    override fun isCredentialsNonExpired(): Boolean = true
    override fun isEnabled(): Boolean = user.status.name.uppercase() == "ACTIVE"
}
