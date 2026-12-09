import { media } from "@/lib/media"
export type ResearchProject = {
    id: string
    slug: string
    title: string
    description: string
    image: string
    tags: string[]
    content: ResearchContent[]
    team?: TeamMember[]
    publications?: Publication[]
    relatedProjects?: string[]
    repository?: string
}

export type ResearchContent = {
    type: "paragraph" | "heading" | "subheading" | "image" | "code" | "quote" | "list" | "video"
    content: string
    items?: string[] // For lists
    caption?: string // For images
    language?: string // For code blocks
    alt?: string // For images
}

export type TeamMember = {
    name: string
    role: string
    avatar: string
    bio?: string
}

export type Publication = {
    title: string
    authors: string
    conference: string
    year: string
    link: string
    abstract?: string
    doi?: string
    published?: string
}

export const nearKartPublication: Publication = {
    "title": "AI-Powered Personalization and Decision Support in E-Commerce : The Near kart Platform",
    "authors": "Sohom Mukherjee, Debobrata Pal, Prity Mahato, Smaranika Mondal, Tanmoy Ganguly, Ms. Madhusmita Mishra, Mr. Amrut Ranjan Jena",
    "conference": "International Journal of Scientific Research in Science and Technology (IJSRST), Volume 12, Issue 14, pp. 424–432",
    "year": "2025",
    "published": "16 May 2025",
    "doi": "10.32628/IJSRST25121440",
    "link": "https://ijsrst.com/IJSRST25121440",
    "abstract": "NearKart combines product data from e-commerce platforms with recommendation techniques and semantic analysis to support personalized shopping and product comparison."
}

export const researchProjects: ResearchProject[] = [
    {
        id: "nearkart",
        slug: "nearkart",
        title: "AI-Powered Personalization and Decision Support in E-Commerce: The NearKart Platform",
        description: "Published academic research on AI-powered shopping, product data aggregation, ETL and personalized recommendations.",
        image: media.nearkart,
        tags: ["Data Engineering", "Python", "Machine Learning", "PostgreSQL", "MongoDB", "Selenium", "Docker", "Kubernetes"],
        content: [
          {
                    "type": "heading",
                    "content": "Abstract"
          },
          {
                    "type": "paragraph",
                    "content": "NearKart is an AI-powered smart shopping platform that helps users find affordable, high-quality products tailored to their needs. By using clustering techniques and semantic analysis, it processes data from various e-commerce platforms, analyzing factors like price, quality, and user reviews. The system offers personalized recommendations, real-time insights, and directs users to trusted sellers, eliminating manual comparisons. NearKart streamlines product discovery, enhances decision-making, and sets a new standard for efficient, data-driven, and user-centric online shopping."
          },
          {
                    "type": "paragraph",
                    "content": "Keywords — AI, recommendation systems, e-commerce, semantic analysis, real-time personalization."
          },
          {
                    "type": "heading",
                    "content": "I. INTRODUCTION"
          },
          {
                    "type": "paragraph",
                    "content": "The exponential growth of e-commerce has reshaped consumer behavior and introduced unprecedented convenience in the way people purchase goods and services. However, this digital transformation has disproportionately benefited large-scale enterprises, leaving small and local vendors struggling to remain competitive. NearKart addresses this imbalance by creating an inclusive digital marketplace that empowers small vendors through enhanced online visibility and reach. By incorporating contextual information in recommendation mechanisms [1], the platform provides more relevant and situationally-aware suggestions to users, improving their shopping experience and helping local sellers stand out. To further support small businesses, NearKart employs supervised learning algorithms with hyperparameter optimization to predict and prevent customer churn [2], enabling vendors to take timely action in retaining their customer base. Additionally, the integration of AI-powered chatbot technologies enhances real-time customer interactions, streamlines query resolution, and provides 24/7 support to small vendors who often lack dedicated customer service teams [3]. NearKart also leverages hybrid recommendation strategies, combining both content-based and collaborative filtering methods [4], to ensure that product recommendations are accurate, personalized, and dynamically responsive to user behavior. Moreover, the platform adopts a topic-based recommender system that aligns with user interests and promotes discoverability of niche local products on electronic marketplaces [5]. By embedding CRM-focused functionalities such as customer segmentation and engagement tracking, NearKart fosters long-term vendor-customer relationships [6]. Finally, inspired by recent advances in AI-based e-commerce personalization [7], the platform continuously evolves through behavioral insights and data-driven adaptations to meet consumer demands while supporting the growth of local commerce. In doing so, NearKart not only empowers small vendors with digital tools but also promotes an equitable and efficient ecosystem for all stakeholders involved in the retail value chain."
          },
          {
                    "type": "heading",
                    "content": "II. LITERATURE SURVEY"
          },
          {
                    "type": "paragraph",
                    "content": "The e-commerce revolution, while enabling greater convenience and variety, has brought forth significant challenges. With endless product options scattered across different platforms, consumers often experience information overload and decision fatigue. The decentralized nature of product listings, customer reviews, and pricing details creates inefficiencies in shopping journeys and makes it difficult to make well-informed choices. Existing platforms also lack personalized support, forcing users to conduct extensive manual comparisons across websites. This project proposes a unified, AI-powered platform that consolidates data from multiple sources to offer comprehensive, real-time insights and tailored recommendations. By integrating advanced algorithms and conversational agents, the system aims to address these pain points, streamline the user experience, and redefine the future of digital retail."
          },
          {
                    "type": "subheading",
                    "content": "A. Data Aggregation"
          },
          {
                    "type": "paragraph",
                    "content": "NearKart aggregates product information, pricing, availability, and reviews from prominent e-commerce platforms such as Amazon, eBay, Walmart, and Target. This is achieved through the deployment of web scraping techniques and API integrations. All collected data is stored in a centralized database, enabling efficient retrieval, high-speed querying, and reliable analysis."
          },
          {
                    "type": "subheading",
                    "content": "B. Recommendation Engine"
          },
          {
                    "type": "paragraph",
                    "content": "The platform incorporates a sophisticated recommendation engine that utilizes collaborative filtering, content-based filtering, and hybrid machine learning models. This engine is further enhanced through sentiment analysis of user reviews, ensuring recommendations are relevant, trustworthy, and reflective of product quality and pricing dynamics."
          },
          {
                    "type": "subheading",
                    "content": "C. AI-Powered Conversational Agent"
          },
          {
                    "type": "paragraph",
                    "content": "A large language model (LLM) is embedded into the system to serve as an interactive conversational agent. It handles user queries in natural language, provides intelligent product suggestions, and supports real-time decision-making. Real-time user profiling ensures highly personalized interactions based on individual preferences and behavior."
          },
          {
                    "type": "subheading",
                    "content": "D. Enhanced User Interface"
          },
          {
                    "type": "paragraph",
                    "content": "The platform is designed with a responsive, user-friendly interface featuring advanced search capabilities, product comparison charts, and visual decision aids. Full cross-platform compatibility ensures a consistent and smooth experience across desktops, tablets, and mobile devices."
          },
          {
                    "type": "heading",
                    "content": "III. METHODOLOGY"
          },
          {
                    "type": "paragraph",
                    "content": "The development of NearKart follows a modular, iterative methodology comprising six major stages:"
          },
          {
                    "type": "subheading",
                    "content": "A. Data Collection"
          },
          {
                    "type": "paragraph",
                    "content": "Product data is sourced via web scraping and API access from key e-commerce platforms. This raw data undergoes cleaning and normalization to ensure uniformity across different formats and platforms."
          },
          {
                    "type": "subheading",
                    "content": "B. ETL Pipeline"
          },
          {
                    "type": "paragraph",
                    "content": "An Extract-Transform-Load (ETL) process is implemented to move the curated data into a centralized storage system. Preprocessing techniques are applied to enhance data integrity and relevance."
          },
          {
                    "type": "subheading",
                    "content": "C. Recommendation Engine Development"
          },
          {
                    "type": "paragraph",
                    "content": "Machine learning models are trained on the curated dataset to identify patterns in user behavior and product performance. Sentiment analysis of reviews is incorporated to fine-tune recommendation accuracy."
          },
          {
                    "type": "subheading",
                    "content": "D. Conversational Agent Integration"
          },
          {
                    "type": "paragraph",
                    "content": "State-of-the-art large language models (LLMs) are fine-tuned and integrated to provide real-time, context-aware conversations with users tailored to the e-commerce domain."
          },
          {
                    "type": "subheading",
                    "content": "E. User Interface Design"
          },
          {
                    "type": "paragraph",
                    "content": "The front end is built with a focus on usability, responsiveness, and accessibility. Advanced filtering, product comparison tools, and intuitive navigation features are implemented."
          },
          {
                    "type": "subheading",
                    "content": "F. Continuous Feedback Loop"
          },
          {
                    "type": "paragraph",
                    "content": "A real-time feedback system captures user interactions and preferences, which are used to retrain models and refine product suggestions continuously."
          },
          {
                    "type": "heading",
                    "content": "IV. KEY FEATURES"
          },
          {
                    "type": "subheading",
                    "content": "A. Comprehensive Product Comparison"
          },
          {
                    "type": "paragraph",
                    "content": "Users can compare multiple products simultaneously based on price, features, availability, and customer reviews, enabling data-driven decisions."
          },
          {
                    "type": "subheading",
                    "content": "B. Dynamic Search and Filters"
          },
          {
                    "type": "paragraph",
                    "content": "The search engine includes dynamic filters allowing users to sort and narrow results by ratings, price, availability, and other attributes."
          },
          {
                    "type": "subheading",
                    "content": "C. Real-Time Recommendations"
          },
          {
                    "type": "paragraph",
                    "content": "The system provides adaptive product suggestions informed by user browsing patterns, interaction history, and current market trends."
          },
          {
                    "type": "subheading",
                    "content": "D. Conversational AI Support"
          },
          {
                    "type": "paragraph",
                    "content": "An AI chatbot handles complex queries, guides users through the platform, and offers personalized assistance in real time."
          },
          {
                    "type": "subheading",
                    "content": "E. Scalable and Secure Architecture"
          },
          {
                    "type": "paragraph",
                    "content": "Built on a microservices framework, the platform ensures modularity, scalability, and security using protocols such as OAuth2 and JWT."
          },
          {
                    "type": "heading",
                    "content": "V. IMPLEMENTATION AND TECHNOLOGIES"
          },
          {
                    "type": "paragraph",
                    "content": "The development of the NearKart platform leverages a multi-layered technology stack to ensure high performance, modularity, and scalability. Each component plays a critical role in delivering a robust and intelligent user experience."
          },
          {
                    "type": "subheading",
                    "content": "A. Frontend Development"
          },
          {
                    "type": "paragraph",
                    "content": "The frontend is built using React and Next.js, enabling the creation of a responsive and dynamic user interface. React’s component-based structure allows for efficient UI updates and reusable code, while Next.js enhances performance through server-side rendering and supports static generation, improving load times and search engine visibility."
          },
          {
                    "type": "subheading",
                    "content": "B. Backend Development"
          },
          {
                    "type": "paragraph",
                    "content": "A hybrid backend is implemented using Node.js and Django. Node.js offers non-blocking, event-driven architecture suitable for real-time data handling and API services. Django, with its secure and scalable architecture, manages data-intensive operations and supports the administrative functionality required for maintaining the recommendation system and user data."
          },
          {
                    "type": "subheading",
                    "content": "C. Web Scraping and Data Acquisition"
          },
          {
                    "type": "paragraph",
                    "content": "Product data is sourced from various online platforms using BeautifulSoup and Selenium. BeautifulSoup efficiently parses HTML documents for static data extraction, while Selenium automates interactions with dynamically rendered websites, enabling comprehensive data retrieval even from JavaScript-heavy pages."
          },
          {
                    "type": "subheading",
                    "content": "D. Database Management"
          },
          {
                    "type": "paragraph",
                    "content": "A dual-database strategy is adopted to efficiently handle both structured and unstructured data. PostgreSQL, a relational database, is used for structured data such as user accounts, product metadata, and transactions. MongoDB, a NoSQL database, manages unstructured data like product reviews and clickstream logs, providing flexibility in data modeling and high scalability."
          },
          {
                    "type": "subheading",
                    "content": "E. Machine Learning Frameworks"
          },
          {
                    "type": "paragraph",
                    "content": "The platform utilizes Scikit-learn and TensorFlow for implementing machine learning models. Scikit-learn supports classical algorithms such as clustering and regression, essential for collaborative and content-based recommendation techniques. TensorFlow powers deep learning models, enabling the system to learn complex user patterns and provide accurate, adaptive suggestions."
          },
          {
                    "type": "subheading",
                    "content": "F. Conversational AI Integration"
          },
          {
                    "type": "paragraph",
                    "content": "To facilitate intelligent interaction, the system integrates leading large language models (LLMs) such as ChatGPT, Claude, and LLaMA. These models enable the conversational agent to understand natural language queries, engage in contextual dialogue, and offer personalized recommendations. This component significantly enhances user engagement and satisfaction."
          },
          {
                    "type": "subheading",
                    "content": "G. Containerization and Deployment"
          },
          {
                    "type": "paragraph",
                    "content": "Deployment is managed using Docker and Kubernetes. Docker ensures application consistency across different environments by encapsulating dependencies in containers. Kubernetes orchestrates these containers, allowing for automated scaling, load balancing, and self-healing infrastructure. This setup supports continuous integration and deployment (CI/CD), promoting reliability and maintainability."
          },
          {
                    "type": "heading",
                    "content": "VI. RESULTS AND FINDINGS"
          },
          {
                    "type": "subheading",
                    "content": "A. Database Design and Implementation"
          },
          {
                    "type": "paragraph",
                    "content": "A well-structured database system forms the backbone of the NearKart platform, supporting efficient data storage, retrieval, and processing for product listings, user interactions, and recommendation workflows. The database is designed to accommodate a wide variety of product categories and maintain relationships between product information and their respective categories. The architecture ensures that both structured and semi-structured data can be handled with high performance and scalability."
          },
          {
                    "type": "paragraph",
                    "content": "1) Relational Schema Overview: The relational database schema consists primarily of two core tables: Categories and Products. Each product is linked to a specific category using a foreign key relationship (CategoriesID), thereby enabling categorized browsing and filtering functionalities. The Products table contains essential fields such as Id, Name, Description, and CategoriesID. These fields capture product-specific metadata like titles, feature summaries, and the category each product belongs to. The Categories table includes fields like Id and Name, storing distinct category labels such as “Headphones,” “Clothings,” “Home Appliances,” and “Books.” This separation of categories from product details ensures normalization and facilitates efficient querying and scalability."
          },
          {
                    "type": "paragraph",
                    "content": "2) Sample Dataset Illustration: To better understand the structure, a sample data snapshot from the database is illustrated in Figure 1. It shows a join result between the Products and Categories tables, where each product is matched with its respective category name. This dataset includes entries like the AirPods Pro under the Headphones category, Levi’s 501 Jeans under Clothings, and Atomic Habits under Books. Each row in the result set represents a product with its corresponding description and categorical classification."
          },
          {
                    "type": "quote",
                    "content": "Figure 1: Joined view of Products and Categories tables from the NearKart database showing example entries (See original publication for figure.)"
          },
          {
                    "type": "paragraph",
                    "content": "across various categories."
          },
          {
                    "type": "paragraph",
                    "content": "3) Functional Scope and Use Cases: This database design supports several core functionalities of the NearKart platform:"
          },
          {
                    "type": "paragraph",
                    "content": "• Product Browsing and Filtering: Enables users to search products by category or keyword efficiently."
          },
          {
                    "type": "paragraph",
                    "content": "• Recommendation Integration: Provides structured inputs for AI models to generate personalized"
          },
          {
                    "type": "paragraph",
                    "content": "recommendations."
          },
          {
                    "type": "paragraph",
                    "content": "• Data Aggregation Management: Facilitates the ingestion and classification of products scraped from"
          },
          {
                    "type": "paragraph",
                    "content": "multiple e-commerce platforms."
          },
          {
                    "type": "paragraph",
                    "content": "Additionally, the architecture supports integration with both SQL-based querying (PostgreSQL) for structured operations and NoSQL (MongoDB) for handling unstructured elements like user logs and real-time preferences. This hybrid strategy provides both relational consistency and data flexibility, crucial for performance and user experience optimization."
          },
          {
                    "type": "subheading",
                    "content": "B. Recommendation System Implementation"
          },
          {
                    "type": "paragraph",
                    "content": "The recommendation system in NearKart is developed using Python and key libraries including Pandas, NumPy, Matplotlib, and Scikit-learn. The system leverages item-based collaborative filtering, a widely used technique in recommendation engines, where similarities between items are computed based on user interaction data."
          },
          {
                    "type": "paragraph",
                    "content": "1) Data Preprocessing: The code begins by importing the dataset, which contains user-product interactions, particularly focusing on product names and user ratings. The data is cleaned and structured into a user-item matrix using Pandas' pivot_table() function, where each row represents a user, and each column corresponds to a product. Missing values in this matrix are addressed by filling them with zeros or neutral ratings to ensure matrix operability."
          },
          {
                    "type": "paragraph",
                    "content": "2) Correlation Matrix Computation: To determine the similarity between products, the Pearson correlation coefficient is applied across the transposed user-item matrix. This results in a correlation matrix, which captures the degree of similarity between products based on user behavior patterns. The use of corrwith() from Pandas facilitates the computation of pairwise correlations between the selected product and the rest of the dataset."
          },
          {
                    "type": "quote",
                    "content": "Figure 2: Correlation matrix heatmap showing inter-product similarity based on user ratings. (See original publication for figure.)"
          },
          {
                    "type": "paragraph",
                    "content": "3) Recommendation Generation: After computing the correlation scores, the system filters out products that do not meet a minimum interaction threshold to improve recommendation reliability. The remaining items are sorted by descending correlation, and the top entries are returned as recommendations. This approach ensures that only highly relevant and statistically significant products are recommended."
          },
          {
                    "type": "quote",
                    "content": "Figure 3: Output snippet of recommended products generated for a sample input item. (See original publication for figure.)"
          },
          {
                    "type": "paragraph",
                    "content": "4) Output Visualization: The final section of the code includes visual outputs such as tables of recommended items and correlation plots, aiding in the interpretation of results. These visuals help validate the effectiveness of the recommendation strategy and offer insight into how user preferences influence product relationships."
          },
          {
                    "type": "quote",
                    "content": "Figure 4: Output visualization. (See original publication for figure.)"
          },
          {
                    "type": "paragraph",
                    "content": "This implementation forms a strong baseline for NearKart’s intelligent recommendation system and sets the stage for integration with hybrid models involving sentiment analysis and deep learning-based embeddings. Additional enhancements, such as real-time user feedback loops and contextual personalization, can be incorporated in future iterations."
          },
          {
                    "type": "subheading",
                    "content": "C. Web Scraping"
          },
          {
                    "type": "paragraph",
                    "content": "As part of the data acquisition module, a robust and adaptable Python-based web scraper was developed using Selenium and BeautifulSoup. This scraper is integral to the NearKart ecosystem, enabling the aggregation of product data from dynamic, JavaScript-heavy e-commerce platforms such as Flipkart. The scraper simulates real browser activity, thereby successfully bypassing client-side rendering constraints often encountered with static crawlers."
          },
          {
                    "type": "paragraph",
                    "content": "1) Functionality and Design: The scraper operates in headless mode, allowing automated data collection without opening a visible browser window, thereby optimizing resource consumption and operational stealth. Selenium enables the tool to interact with dynamic elements, including content loaded after page initialization and modals such as pop-up login prompts. These design choices ensure that the scraper can execute end-to-end navigation workflows typical of a human user, enhancing the fidelity of data extraction."
          },
          {
                    "type": "paragraph",
                    "content": "2) Dynamic Content and Customization: An important strength of this scraper lies in its modular and customizable architecture. The main scraping logic, encapsulated in a function within main.py, can be modified to extract a wide range of metadata—including product names, prices, availability, and ratings. This flexibility allows the scraper to adapt quickly to different category pages and UI changes, making it suitable for long-term deployment."
          },
          {
                    "type": "paragraph",
                    "content": "3) Integration and Output: Data collected via this tool feeds directly into NearKart's database layer, where it is preprocessed and subsequently used for training recommendation models. Initial runs of the scraper produced high-quality datasets that included hundreds of product entries per execution, showcasing the efficiency of the underlying automation."
          },
          {
                    "type": "subheading",
                    "content": "Table 1 — Product name and price extracted from Flipkart’s homepage"
          },
          {
                    "type": "paragraph",
                    "content": "Realme Narzo 50A — ₹8,499"
          },
          {
                    "type": "paragraph",
                    "content": "Boat Rockerz 255 Pro+ Headset — ₹1,299"
          },
          {
                    "type": "paragraph",
                    "content": "Samsung Galaxy M13 — ₹10,999"
          },
          {
                    "type": "paragraph",
                    "content": "Table 1: Sample output of the scraper capturing product names and prices from Flipkart."
          },
          {
                    "type": "paragraph",
                    "content": "4) 4) Operational Reliability: To ensure robustness, the scraper includes error-handling for common issues such as 403 Forbidden responses and ChromeDriver mismatches. The inclusion of webdriver-manager automates driver management, reducing manual intervention. Additionally, proxy support is integrated to mitigate IP blocking and rate limiting in high-frequency scraping scenarios."
          },
          {
                    "type": "heading",
                    "content": "VII. FUTURE SCOPE"
          },
          {
                    "type": "paragraph",
                    "content": "The NearKart platform lays the groundwork for further innovation in AI-powered commerce. Future developments may include:"
          },
          {
                    "type": "paragraph",
                    "content": "• Enhanced AI chatbot capabilities using more advanced NLP models"
          },
          {
                    "type": "paragraph",
                    "content": "• Broader data acquisition from additional marketplaces and product categories"
          },
          {
                    "type": "paragraph",
                    "content": "• More refined recommendation algorithms based on real-time behavior"
          },
          {
                    "type": "paragraph",
                    "content": "• Customizable filtering and smart auto-suggestions for intuitive search experiences"
          },
          {
                    "type": "paragraph",
                    "content": "• Mobile application development with features like offline browsing and geo-targeted deals"
          },
          {
                    "type": "heading",
                    "content": "VIII. CONCLUSION"
          },
          {
                    "type": "paragraph",
                    "content": "This project addresses the growing complexity of online shopping by providing a unified, AI-enhanced platform that centralizes product data and delivers intelligent, personalized recommendations. By bridging fragmented information across e-commerce platforms and incorporating real-time conversational AI, NearKart significantly enhances the consumer decision-making process. The system not only streamlines the shopping experience but also supports small vendors and promotes digital inclusivity. As a scalable and adaptive solution, NearKart represents a forward-looking model for the next generation of e-commerce platforms."
          },
          {
                    "type": "heading",
                    "content": "IX. ACKNOWLEDGEMENT"
          },
          {
                    "type": "paragraph",
                    "content": "We would like to take this opportunity to express our gratitude towards all the people who have in various ways, helped us in the successful completion of our final year project on work “NearKart” done satisfactorily at Dr. Sudhir Chandra Sur Institute of Technology and Sports Complex. We convey our gratitude to Ms. Madhusmita Mishra, Assistant Professor of Computer Science and Engineering Department for giving us the constant source of inspiration and help us in preparing the project, personally correcting our work and providing encouragement throughout the project. In this regard we are especially thankful to our Head of the Department Dr. Amrut Ranjan Jena for steering us through the tough as well as easy phase of the project in a result-oriented manner with concerned attention. A special thanks to all the faculty members of our Computer Science and Engineering Department. We will also love to take this opportunity to tell the readers of the material that their comments, be it appreciation or criticism would be the most valuable thing to us. That will be something we will always be thankful to."
          },
          {
                    "type": "heading",
                    "content": "X. REFERENCES"
          },
          {
                    "type": "paragraph",
                    "content": "[1]. G. Adomavicius, R. Sankaranarayanan, S. Sen, and A. Tuzhilin, “Incorporating contextual information in recommender systems using a multidimensional approach,” ACM Trans. Inf. Syst., vol. 23, no. 1, pp. 103– 145, Jan. 2005, doi: 10.1145/1055709.1055714."
          },
          {
                    "type": "paragraph",
                    "content": "[2]. M. Loukili, F. Messaoudi, and M. El Ghazi, “Supervised learning algorithms for predicting customer churn with hyperparameter optimization,” Int. J. Adv. Soft Comput. Appl., vol. 14, no. 3, pp. 49–63, 2022, doi: 10.15849/IJASCA.221128.04."
          },
          {
                    "type": "paragraph",
                    "content": "[3]. E. Adamopoulou and L. Moussiades, “Chatbots: History, technology, and applications,” Mach. Learn. Appl., vol. 2, p. 100006, 2020, doi: 10.1016/j.mlwa.2020.100006."
          },
          {
                    "type": "paragraph",
                    "content": "[4]. M. Balabanović and Y. Shoham, “Fab: content-based, collaborative recommendation,” Commun. ACM, vol. 40, no. 3, pp. 66–72, Mar. 1997."
          },
          {
                    "type": "paragraph",
                    "content": "[5]. K. Christidis and G. Mentzas, “A topic-based recommender system for electronic marketplace platforms,” in Proc. 2012 IEEE 24th Int. Conf. Tools Artif. Intell., Athens, Greece, Nov. 2012, pp. 381–388, doi: 10.1109/TAAI.2012.76."
          },
          {
                    "type": "paragraph",
                    "content": "[6]. S. Sota, H. Chaudhry, A. Chamaria, and A. Chauhan, “Customer relationship management research from 2007 to 2016: An academic literature review,” J. Relatsh. Mark., published online May 21, 2018, doi: 10.1080/15332667.2018.1440148."
          },
          {
                    "type": "paragraph",
                    "content": "[7]. W. Chen, Z. Zheng, J. Zhang, W. Xu, W. Wang, and H. Wang, “AI-based e-commerce personalization: A survey,” IEEE Access, vol. 8, pp. 11614–11634, 2020, doi: 10.1109/ACCESS.2019.2962614."
          },
          {
                    "type": "paragraph",
                    "content": "Source: IJSRST, Volume 12, Issue 14, May–June 2025, pp. 424–432. Published 16 May 2025. Copyright © 2025 the authors. The original paper states CC BY-NC 4.0. Figures remain available in the official journal publication."
          }
],
        publications: [nearKartPublication]
    }

]

export function getResearchProjectBySlug(slug: string): ResearchProject | undefined {
    return researchProjects.find((project) => project.slug === slug)
}

export function getRelatedResearchProjects(projectIds: string[]): ResearchProject[] {
    return researchProjects.filter((project) => projectIds.includes(project.id))
}
