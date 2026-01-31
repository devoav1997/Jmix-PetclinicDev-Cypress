Feature: Login Jmix Petclinic

  Scenario: TC-LOGIN-001 Halaman login tampil
    Given User membuka halaman login
    Then Judul halaman login tampil
    And Field username tampil
    And Field password tampil
    And Tombol login tampil

  Scenario: TC-LOGIN-002 Login berhasil
    Given User membuka halaman login
    When User login dengan username "joy" dan password "joy"
    Then User berhasil login

  Scenario: TC-LOGIN-003 Login gagal
    Given User membuka halaman login
    When User login dengan username "admin" dan password "salah"
    Then Muncul pesan login gagal

  Scenario: TC-LOGIN-004 Username kosong
    Given User membuka halaman login
    When User login tanpa username "" dan password "joy"
    Then Muncul validasi username

  Scenario: TC-LOGIN-005 Password kosong
    Given User membuka halaman login
    When User login dengan username "joy" dan tanpa password ""
    Then Muncul validasi password

  Scenario: TC-LOGIN-006 Password masking
    Given User membuka halaman login
    When User mengisi password "joy"
    Then Password harus tersembunyi

  Scenario: TC-LOGIN-007 Toggle show hide password
    Given User membuka halaman login
    When User mengisi password "joy"
    And User klik toggle password
    Then Password terlihat
    When User klik toggle password
    Then Password tersembunyi kembali

  Scenario: TC-LOGIN-008 Remember me
    Given User membuka halaman login
    When User centang remember me
    And User login dengan username "joy" dan password "joy"
    Then Username tersimpan setelah logout

  Scenario: TC-LOGIN-009 Ganti bahasa
    Given User membuka halaman login
    When User mengganti bahasa
    Then Bahasa berubah
