package org.smarteis.agrirmsbackend.controller

import org.smarteis.agrirmsbackend.model.Setting
import org.smarteis.agrirmsbackend.service.SettingsService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api")
class SettingsController(
    private val settingsService: SettingsService
) {

    @GetMapping("/settings/org")
    fun getSettings(): ResponseEntity<Setting> {
        return ResponseEntity.ok(settingsService.getSettings())
    }

    @PutMapping("/settings/org")
    fun updateSettings(@RequestBody setting: Setting): ResponseEntity<Setting> {
        return ResponseEntity.ok(settingsService.updateSettings(setting))
    }
}
