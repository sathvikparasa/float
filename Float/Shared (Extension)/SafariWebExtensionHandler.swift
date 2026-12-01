import Foundation

// Required entry point for a Safari Web Extension. Float doesn't use native
// messaging, so this just completes any request without reading or storing anything.
class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        context.completeRequest(returningItems: nil, completionHandler: nil)
    }
}
