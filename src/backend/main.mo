import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    name : Text;
    price : Float;
    category : Text;
    description : Text;
    badge : ?Text;
  };

  type Faq = {
    question : Text;
    answer : Text;
  };

  let products = List.empty<Product>();
  let faqs = List.empty<Faq>();
  let newsletterEmails = List.empty<Text>();

  public shared ({ caller }) func addNewsletterEmail(email : Text) : async () {
    if (newsletterEmails.any(func(e) { e.toLower() == email.toLower() })) {
      Runtime.trap("Email already subscribed!");
    };
    newsletterEmails.add(email);
  };

  public query ({ caller }) func getProducts() : async [Product] {
    products.toArray();
  };

  public query ({ caller }) func getFaqs() : async [Faq] {
    faqs.toArray();
  };

  public query ({ caller }) func getNewsletterEmails() : async [Text] {
    newsletterEmails.toArray();
  };
};
