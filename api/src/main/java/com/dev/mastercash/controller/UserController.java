package com.dev.mastercash.controller;

import com.dev.mastercash.dto.user.*;
import com.dev.mastercash.entity.User;
import com.dev.mastercash.service.UserService;
import com.dev.mastercash.utils.PageResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(value = "/api/v1/users")
public class UserController {

    @Autowired
    private UserService service;

    // TODO: remove after esse findAll
    @GetMapping
    public ResponseEntity<PageResponse<UserCreateDTO>> findAll(Pageable pageable){
        Page<UserCreateDTO> list = service.findAllPaged(pageable);
        return ResponseEntity.ok(new PageResponse<>(list));
    }

    @GetMapping("/me")
    public UserResponseDTO me(@AuthenticationPrincipal User user) {
        return UserResponseDTO.from(user);
    }

    @PutMapping("/me/password")
    public void changePassword(@RequestBody ChangePasswordDTO dto,
                               @AuthenticationPrincipal User user) {
        service.changePassword(user, dto);
    }

    @PatchMapping(value = "/{id}")
    public ResponseEntity<UserResponseDTO> update(@PathVariable String id,
                                                  @Valid @RequestBody UpdateUserRequestDTO body,
                                                  @AuthenticationPrincipal User user){
        UserResponseDTO response  = service.update(id, body, user);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping(value = "/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id,
                                        @AuthenticationPrincipal User user){
        service.delete(id, user);

        ResponseCookie cookie = ResponseCookie.from("token", "")
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(0)
                .build();

        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .build();
    }

    @DeleteMapping("/me/data")
    public ResponseEntity<Void> clearAccountData(
            @AuthenticationPrincipal User user) {
        service.clearUserData(user.getId());
        return ResponseEntity.noContent().build();
    }
}
