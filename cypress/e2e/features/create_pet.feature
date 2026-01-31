Feature: Create Pet

  Background:
    Given User sudah login sebagai "joy" dan "joy"

  Scenario: TC-PET-001 Open Create Form
    Given User membuka halaman pet
    When User klik tombol Create
    Then Form Create Pet tampil

  Scenario: TC-PET-002 Create Pet Success
    Given User membuka halaman pet
    When User klik tombol Create
    And User isi data pet
    And User klik tombol OK
    Then Data pet berhasil tersimpan

  Scenario: TC-PET-003 Cancel Create Pet
    Given User membuka halaman pet
    When User klik tombol Create
    And User klik tombol Cancel
    Then Form Create tertutup
