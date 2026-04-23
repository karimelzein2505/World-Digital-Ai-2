cmake_minimum_required(VERSION 3.5)
project(worlddigitalai-api CXX)

# ── Nix store paths for dependencies ──────────────────────────────────────
set(DROGON_PREFIX "/nix/store/rjk27zblijkzpn6fcrb4lpzicmclmwcy-drogon-1.9.10")
set(JSONCPP_PREFIX "/nix/store/64glrhh06kswiq95c1xfj9kmli32rnpv-jsoncpp-1.9.6")
set(UUID_PREFIX "/nix/store/12n3bb8jydmpziyh22ka53gnasywqqss-libossp-uuid-1.6.2")

set(UUID_DIR "${UUID_PREFIX}")
# Force OSSP UUID (not util-linux libuuid which has a different API)
set(UUID_LIBRARY "${UUID_PREFIX}/lib/libuuid.so" CACHE FILEPATH "OSSP UUID library" FORCE)
set(UUID_INCLUDE_DIR "${UUID_PREFIX}/include" CACHE PATH "OSSP UUID include dir" FORCE)
set(UUID_LIBRARIES "${UUID_PREFIX}/lib/libuuid.so" CACHE STRING "" FORCE)
set(UUID_INCLUDE_DIRS "${UUID_PREFIX}/include" CACHE STRING "" FORCE)
set(UUID_FOUND TRUE CACHE BOOL "" FORCE)

list(APPEND CMAKE_PREFIX_PATH
    "${DROGON_PREFIX}"
    "${JSONCPP_PREFIX}"
    "${UUID_PREFIX}"
)

include(CheckIncludeFileCXX)

check_include_file_cxx(any HAS_ANY)
check_include_file_cxx(string_view HAS_STRING_VIEW)
check_include_file_cxx(coroutine HAS_COROUTINE)
if (NOT "${CMAKE_CXX_STANDARD}" STREQUAL "")
    # Do nothing
elseif (HAS_ANY AND HAS_STRING_VIEW AND HAS_COROUTINE)
    set(CMAKE_CXX_STANDARD 20)
elseif (HAS_ANY AND HAS_STRING_VIEW)
    set(CMAKE_CXX_STANDARD 17)
else ()
    set(CMAKE_CXX_STANDARD 14)
endif ()

set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(${PROJECT_NAME} main.cc)

# ── Drogon via CMake config ────────────────────────────────────────────────
find_package(Drogon CONFIG REQUIRED)
target_link_libraries(${PROJECT_NAME} PRIVATE Drogon::Drogon)

# ── C++ standard check ────────────────────────────────────────────────────
if (CMAKE_CXX_STANDARD LESS 17)
    message(FATAL_ERROR "c++17 or higher is required")
elseif (CMAKE_CXX_STANDARD LESS 20)
    message(STATUS "use c++17")
else ()
    message(STATUS "use c++20")
endif ()

# ── Source files ──────────────────────────────────────────────────────────
aux_source_directory(controllers CTL_SRC)
aux_source_directory(filters FILTER_SRC)
aux_source_directory(plugins PLUGIN_SRC)
aux_source_directory(models MODEL_SRC)

drogon_create_views(${PROJECT_NAME} ${CMAKE_CURRENT_SOURCE_DIR}/views
                    ${CMAKE_CURRENT_BINARY_DIR})

target_include_directories(${PROJECT_NAME}
                           PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}
                                   ${CMAKE_CURRENT_SOURCE_DIR}/models)
target_sources(${PROJECT_NAME}
               PRIVATE
               ${SRC_DIR}
               ${CTL_SRC}
               ${FILTER_SRC}
               ${PLUGIN_SRC}
               ${MODEL_SRC})

add_subdirectory(test)
