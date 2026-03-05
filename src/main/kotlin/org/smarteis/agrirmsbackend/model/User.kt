package org.smarteis.agrirmsbackend.model

import jakarta.persistence.*
import java.time.LocalDateTime

@Entity
@Table(name = "users")
data class User(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false)
    var firstname: String = "",

    @Column(nullable = false)
    var lastname: String = "",

    @Column(nullable = false, unique = true)
    var email: String = "",

    @Column(nullable = false)
    var password: String = "",

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var role: UserRole = UserRole.OPERATOR,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farm_id")
    var farm: Farm? = null,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var status: UserStatus = UserStatus.ACTIVE,

    @Column(name = "last_login")
    var lastLogin: LocalDateTime? = null
)

enum class UserRole {
    ADMIN, MANAGER, OPERATOR
}

enum class UserStatus {
    ACTIVE, SUSPENDED
}
