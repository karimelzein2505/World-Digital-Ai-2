#include "Database.h"
#include <memory>
#include <stdexcept>
#include <mutex>

namespace {

static mongocxx::instance        g_instance{};
static std::unique_ptr<mongocxx::pool> g_pool;
static std::string               g_dbName;
static std::once_flag            g_initOnce;

} // anonymous namespace

namespace Database {

void init(const std::string& uri, const std::string& dbName) {
    std::call_once(g_initOnce, [&]() {
        if (uri.empty()) {
            // Allow startup without MongoDB; operations will fail at runtime
            g_dbName = dbName;
            return;
        }
        mongocxx::uri mUri(uri);
        g_pool   = std::make_unique<mongocxx::pool>(mUri);
        g_dbName = dbName;
    });
}

mongocxx::pool::entry acquire() {
    if (!g_pool) throw std::runtime_error("MongoDB pool not initialized — check MONGODB_URI");
    return g_pool->acquire();
}

const std::string& dbName() {
    return g_dbName;
}

mongocxx::collection collection(mongocxx::pool::entry& entry, const std::string& colName) {
    return (*entry)[g_dbName][colName];
}

} // namespace Database
