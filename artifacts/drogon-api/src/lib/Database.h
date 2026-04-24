#pragma once
#include <mongocxx/client.hpp>
#include <mongocxx/pool.hpp>
#include <mongocxx/instance.hpp>
#include <mongocxx/uri.hpp>
#include <bsoncxx/document/view.hpp>
#include <bsoncxx/document/value.hpp>
#include <bsoncxx/builder/stream/document.hpp>
#include <bsoncxx/types.hpp>
#include <bsoncxx/oid.hpp>
#include <optional>
#include <string>
#include <memory>

namespace Database {

// Initialize MongoDB connection pool — call once at startup
void init(const std::string& uri, const std::string& dbName);

// Returns a pool entry (RAII — returns to pool on destruction)
mongocxx::pool::entry acquire();

// Return the configured DB name
const std::string& dbName();

// Convenience: return a collection from the pool entry
mongocxx::collection collection(mongocxx::pool::entry& entry, const std::string& colName);

} // namespace Database
