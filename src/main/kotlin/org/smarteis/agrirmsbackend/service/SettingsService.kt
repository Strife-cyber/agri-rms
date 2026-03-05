package org.smarteis.agrirmsbackend.service

import org.smarteis.agrirmsbackend.model.Setting
import org.smarteis.agrirmsbackend.repository.SettingRepository
import org.springframework.stereotype.Service
import jakarta.annotation.PostConstruct

@Service
class SettingsService(
    private val settingRepository: SettingRepository
) {
    
    @PostConstruct
    fun initDefaultSettings() {
        if (settingRepository.count() == 0L) {
            settingRepository.save(
                Setting(
                    orgName = "AgriCorp",
                    timezone = "Europe/Paris",
                    notifications = "{\"stock_alerts\":true,\"weekly_reports\":false}"
                )
            )
        }
    }

    fun getSettings(): Setting {
        return settingRepository.findAll().firstOrNull() 
            ?: throw org.smarteis.agrirmsbackend.exception.ResourceNotFoundException("Settings not found")
    }

    fun updateSettings(settingUpdate: Setting): Setting {
        val current = getSettings()
        current.orgName = settingUpdate.orgName
        current.timezone = settingUpdate.timezone
        current.notifications = settingUpdate.notifications
        return settingRepository.save(current)
    }
}
