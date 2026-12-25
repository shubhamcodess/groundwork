# Groundwork: every topic

This file is written by `build.py`. Edit the files in `content/` instead.

★ marks topics often asked in interviews.

## Java

### Setup and tools

- **JDK, JRE and JVM** ★ (foundation): What the JDK contains, What the JRE is, What the JVM does, Vendors and builds.
- **Release cycle and long-term support versions** (foundation): Six-month releases, LTS versions, Preview and incubator features, Support windows.
- **Installing and switching JDKs** (foundation): Installing a JDK, JAVA_HOME and PATH, Version managers, Toolchains in builds.
- **Compiling and running a program** (foundation): javac, java launcher, main method, class files.
- **IDE basics and the debugger** (foundation): Project setup, Breakpoints, Step over and into, Watches, Conditional breakpoints, Remote debugging.
- **JShell** (foundation): Trying snippets, Commands, Saving a session.
- **Running source files directly (multi-file since 22)** (foundation): Single-file programs, Multi-file programs.
- **Packages, imports and the classpath** (foundation): package and import, Static imports, Classpath, Common classpath errors.
- **Environment variables and system properties** (foundation): System.getenv, System properties, -D flags.
- **Compact source files and instance main methods** (foundation): Instance main, Compact source files, IO helper class.
- **Module import declarations** (foundation): import module, Ambiguous names.

### Language basics

- **Variables and primitive types** (foundation): byte, short, int, long, float and double, char, boolean, Default values, Local, instance and static variables.
- **Type conversion, promotion and casting** (foundation): Widening, Narrowing, Numeric promotion, String to number parsing.
- **Operators, precedence and short-circuiting** (foundation): Arithmetic, Relational and logical, Bitwise and shifts, Ternary, Increment and decrement, Precedence.
- **Integer overflow, floating point and precision** (foundation): Integer overflow, Exact math methods, Floating point error, Comparing doubles.
- **Local variable type inference (var)** (foundation): Where var works, Where it does not, Readability rules.
- **Conditions and loops, labels, break and continue** (foundation): if and else, for loop, Enhanced for loop, while loop, do-while loop, break and continue, Labelled break and continue.
- **Switch expressions and yield** (foundation): Classic switch and fall-through, Arrow form, yield, Exhaustiveness.
- **Arrays, including multidimensional and jagged** (foundation): Declaring and initialising, Length and bounds errors, Multidimensional arrays, Jagged arrays, Copying arrays, Sorting and binary search.
- **Methods, overloading and varargs** (foundation): Parameters and return types, Overloading, Varargs, static methods.
- **Pass-by-value with primitives and references** ★ (foundation): Primitives, Object references, Reassignment inside a method.
- **Recursion and the call stack** (foundation): Base case, Call stack frames, StackOverflowError, Recursion or a loop.
- **Command-line arguments and console input** (foundation): main arguments, Scanner, BufferedReader, Formatted output.
- **Naming conventions and Javadoc, including Markdown comments** (foundation): Naming rules, Javadoc tags, Markdown doc comments.

### Object-oriented programming

- **Classes, objects and references** ★ (foundation): Fields and methods, new and object creation, References and null, Object identity.
- **Constructors and initialization order** ★ (foundation): Default constructor, Overloaded constructors, Constructor chaining, Static and instance blocks, Initialization order.
- **this, super and static members** (foundation): this, super, Static fields, Static methods, When static hurts testing.
- **Access modifiers and encapsulation** ★ (foundation): private, package, protected, public, Getters and setters, Hiding state.
- **Inheritance and method overriding** ★ (foundation): extends, Overriding, @Override, super calls, Single inheritance rule.
- **Polymorphism and dynamic dispatch** ★ (foundation): Compile time and run time types, Dynamic dispatch, Upcasting and downcasting, Field hiding.
- **Overloading, overriding and hiding compared** ★ (core): Overload resolution, Override rules, Method hiding, Covariant return types.
- **Abstract classes and interfaces** ★ (foundation): Abstract classes, Interfaces, Choosing between them, Multiple interfaces.
- **Default, static and private interface methods** ★ (core): default methods, static methods, private methods, Diamond conflicts.
- **Composition compared with inheritance** ★ (core): Has-a and is-a, Delegation, Fragile base class.
- **final variables, methods and classes** (foundation): final variables, final methods, final classes, final is not immutable.
- **Object class: equals, hashCode, toString** ★ (core): equals contract, hashCode contract, toString, Keys in hash collections.
- **Writing immutable classes and defensive copies** ★ (core): Final fields, Defensive copies, Immutable collections inside, Why it helps threads.
- **Shallow and deep copy, clone pitfalls** (core): Shallow copy, Deep copy, clone and Cloneable, Copy constructors.
- **Nested, inner, local and anonymous classes** (core): Static nested, Inner, Local, Anonymous, Hidden outer reference.
- **Enums with fields and behaviour** (core): Constants, Fields and constructors, Per-constant methods, valueOf and values, Enum singleton.
- **Marker interfaces** (core): Serializable and Cloneable, Markers or annotations.
- **Flexible constructor bodies** (advanced): Statements before super, Early field assignment.

### Strings and core types

- **String immutability and the string pool** ★ (core): Why strings are immutable, String pool, intern, Compile-time constants.
- **== compared with equals** ★ (foundation): Reference equality, equals, Comparing with null, Objects.equals.
- **StringBuilder and StringBuffer** ★ (foundation): StringBuilder, StringBuffer, Concatenation in loops.
- **Text blocks** (foundation): Syntax, Indentation, Escapes.
- **String methods and formatting** (foundation): split and join, substring and indexOf, strip and repeat, format and formatted.
- **Wrappers, autoboxing and the Integer cache** ★ (core): Autoboxing and unboxing, Integer cache, Null unboxing errors, Boxing cost.
- **BigInteger, BigDecimal and money** (core): BigInteger, BigDecimal creation, Scale and rounding, compareTo and equals.
- **Math and random number generators** (foundation): Math methods, Random, ThreadLocalRandom, SecureRandom.
- **Regular expressions** (core): Pattern and Matcher, Character classes and quantifiers, Groups, Catastrophic backtracking.
- **Character encodings and UTF-8 by default** (core): Unicode and code points, UTF-8 and UTF-16, Default charset.
- **Locales, resource bundles and number or date formats** (core): Locale, Resource bundles, Number and date formats.

### Exceptions

- **Throwable hierarchy, errors and exceptions** ★ (foundation): Throwable, Error, Exception, RuntimeException.
- **Checked compared with unchecked exceptions** ★ (foundation): Compiler rules, When to use each, Wrapping checked exceptions.
- **try, catch, finally and multi-catch** (foundation): try and catch, finally, Multi-catch, Return inside finally.
- **throw, throws and custom exceptions** (core): throw and throws, Custom exception classes, Error messages.
- **try-with-resources and suppressed exceptions** ★ (core): AutoCloseable, Close order, Suppressed exceptions.
- **Exception rules when overriding** (core): Narrower checked exceptions, Unchecked exceptions.
- **Wrapping and chaining causes** (core): Causes, Keeping the stack trace.
- **Reading NullPointerException messages** (foundation): Reading the message, Objects.requireNonNull.
- **Error handling practices and anti-patterns** (advanced): Catching too broadly, Swallowed exceptions, Logging once, Error responses in services.
- **Reading stack traces** (foundation): Reading frames, Caused by chains, Finding your line.

### Generics

- **Generic classes and methods** (core): Generic classes, Generic methods, Type inference.
- **Bounded type parameters** (core): Upper bounds, Multiple bounds, Recursive bounds.
- **Wildcards and the producer-extends, consumer-super rule** ★ (advanced): extends wildcard, super wildcard, PECS rule, Unbounded wildcard.
- **Type erasure and its limits** ★ (advanced): What is erased, No new T(), No generic arrays, Bridge methods.
- **Raw types and heap pollution** (advanced): Raw types, Heap pollution, @SafeVarargs.

### Collections

- **Collection and Map hierarchy** ★ (foundation): Collection, List, Set, Queue, Map.
- **ArrayList compared with LinkedList** ★ (core): ArrayList growth, LinkedList nodes, Access and insert cost, Removing while looping.
- **HashSet, LinkedHashSet and TreeSet** ★ (core): HashSet, LinkedHashSet, TreeSet, Set operations.
- **HashMap internals: hashing, collisions, trees, resizing** ★ (advanced): Buckets and hashing, Collisions, Treeified bins, Load factor and resize, Mutable keys.
- **LinkedHashMap and building an LRU cache** ★ (advanced): Insertion and access order, removeEldestEntry, LRU cache exercise.
- **TreeMap and NavigableMap** (core): Sorted keys, floor and ceiling, Range views.
- **Queue, Deque and ArrayDeque** (core): Queue methods, Deque as a stack, ArrayDeque.
- **PriorityQueue and heaps** ★ (core): Heap basics, Custom comparator, Top K problems.
- **Iterators, fail-fast and concurrent modification** ★ (core): Iterator, ListIterator, ConcurrentModificationException, Fail-fast and weakly consistent.
- **Comparable and Comparator** ★ (core): Comparable, Comparator, Comparator chaining, Consistency with equals.
- **Collections and Arrays utility methods** (foundation): sort and reverse, binarySearch, frequency and nCopies, Arrays.asList traps.
- **Immutable factories and unmodifiable views** (core): List.of and Map.of, copyOf, Unmodifiable views.
- **Sequenced collections** (core): getFirst and getLast, reversed, Sequenced maps.
- **EnumMap, WeakHashMap and IdentityHashMap** (advanced): EnumMap, WeakHashMap, IdentityHashMap.
- **Choosing a collection by cost** ★ (core): Big-O of each, Ordering needs, Thread safety needs, Memory cost.
- **Writing your own Iterable and Iterator** (core): Iterable, Iterator state, for-each support.

### Lambdas and streams

- **Lambda expressions and effectively final variables** ★ (core): Syntax, Effectively final capture, Target typing, this inside a lambda.
- **Predicate, Function, Consumer, Supplier and custom ones** ★ (core): Predicate, Function, Consumer, Supplier, BinaryOperator, @FunctionalInterface.
- **Method references** (core): Static, Bound instance, Unbound instance, Constructor.
- **Optional and how to misuse it** ★ (core): Creating, map and flatMap, orElse and orElseGet, Misuse as field or parameter.
- **Stream sources, intermediate and terminal operations** ★ (core): Creating streams, filter and map, sorted and distinct, Terminal operations.
- **Laziness and short-circuiting** (core): Lazy intermediate steps, Short-circuit operations.
- **flatMap and reduce** ★ (core): flatMap, reduce with identity, Combiner.
- **Collectors: grouping, partitioning, toMap** ★ (core): toList and toMap, groupingBy, partitioningBy, Downstream collectors, Custom collector.
- **Primitive streams** (core): IntStream and friends, Ranges, Boxing.
- **Parallel streams and when they hurt** ★ (advanced): Common pool, Splitting cost, Ordering, Shared state bugs.
- **Stream gatherers** (advanced): Built-in gatherers, Writing one.
- **Side effects, reuse and debugging of streams** (advanced): Side effects, Reusing a stream, Debugging with peek.
- **Common stream coding exercises** ★ (core): Group employees, Second highest value, Frequency counts, First non-repeated character, Flatten lists.

### Modern Java and upgrades

- **Records** ★ (core): Components, Compact constructor, Records as keys and DTOs, Limits.
- **Sealed classes and interfaces** (core): permits, final, sealed, non-sealed, Exhaustive switch.
- **Pattern matching for instanceof** (core): Binding variables, Scope rules.
- **Pattern matching for switch** (core): Type patterns, Guards, null case, Dominance.
- **Record patterns** (advanced): Destructuring, Nested patterns.
- **Unnamed variables and patterns** (core): Unused variables, Unused pattern parts.
- **Data-oriented style with records, sealed types and switch** (advanced): Model with records and sealed types, Behaviour in switch, When OOP fits better.
- **Primitive types in patterns** (expert): Primitive type patterns, Exactness rules.
- **Lazy constants** (expert): Lazy initialisation, JVM constant folding.
- **What changed from Java 8 to 11, 17, 21 and 25** ★ (core): 8 to 11, 11 to 17, 17 to 21, 21 to 25.
- **Upgrade breakers: sealed internals, removed APIs, final field warnings** (advanced): Closed internals, Removed APIs, Security Manager disabled, Final field warnings.

### Dates, I/O, networking and databases

- **java.time types, durations and periods** (core): Instant, LocalDate and LocalDateTime, ZonedDateTime, Duration and Period, Parsing and formatting.
- **Time zones, daylight saving and safe storage** (core): Zone ids and offsets, Daylight saving, Storing in UTC, Testing with a Clock.
- **Byte and character streams, buffering** (core): InputStream and OutputStream, Reader and Writer, Buffering, Decorator layers.
- **Path and Files** (core): Path, Files read and write, Walking directories, Closing lazy streams.
- **NIO channels, buffers and memory-mapped files** (advanced): Channels, Buffers, Selectors, Memory-mapped files.
- **Serialization, its risks and filters** (advanced): Serializable, serialVersionUID, transient, Deserialization filters.
- **JSON handling with Jackson** (core): ObjectMapper, Annotations, Unknown fields, Streaming large files.
- **HttpClient, including HTTP/2 and HTTP/3** (core): Sync and async calls, Timeouts, HTTP/2 and HTTP/3.
- **Sockets and server sockets** (advanced): TCP client and server, Threads per connection.
- **JDBC connections, statements and result sets** (core): Connection, PreparedStatement, ResultSet, SQL injection.
- **JDBC transactions and connection pooling** ★ (core): Commit and rollback, Isolation levels, Pool settings, Connection leaks.
- **Running external processes** (advanced): ProcessBuilder, Reading output.

### Concurrency basics

- **Processes, threads and the thread lifecycle** ★ (core): Process and thread, Thread states, Context switching.
- **Creating threads: Thread, Runnable, Callable** ★ (core): Thread, Runnable, Callable, start and run.
- **Interruption and cancellation** ★ (advanced): Interrupt flag, InterruptedException, Cooperative cancellation.
- **Race conditions, atomicity and visibility** ★ (core): Check then act, Lost updates, Visibility, Atomicity.
- **synchronized and intrinsic locks** ★ (core): Object monitors, Methods and blocks, Reentrancy, Class locks.
- **wait, notify and spurious wakeups** ★ (advanced): wait and notify, notifyAll, Spurious wakeups, Condition loops.
- **volatile** ★ (advanced): Visibility guarantee, Not atomic, Stop flags.
- **Java memory model and happens-before** ★ (advanced): Happens-before rules, Reordering, final field guarantees.
- **Deadlock, livelock and starvation** ★ (core): Deadlock conditions, Lock ordering, Livelock, Starvation.
- **Safe publication, confinement and immutability** (advanced): Publishing objects, Thread confinement, Immutable sharing.
- **ThreadLocal and leaks** (advanced): ThreadLocal use, Leaks in pools, Inheritable values.
- **Daemon threads and priorities** (core): Daemon threads, Priorities, Shutdown hooks.
- **Thread-safe singletons and double-checked locking** ★ (advanced): Lazy singleton, Double-checked locking, Holder idiom, Enum singleton.

### Concurrency toolkit

- **ExecutorService and thread pools** ★ (core): Executor and ExecutorService, Fixed and cached pools, submit and execute, Shutdown.
- **Pool sizing, queues and rejection policies** ★ (advanced): Core and max size, Work queues, Rejection policies, Sizing for CPU and IO, Monitoring pools.
- **Scheduled executors** (core): Delays, Fixed rate and fixed delay, Exceptions stop the schedule.
- **Future and timeouts** (core): get with timeout, cancel, invokeAll and invokeAny.
- **CompletableFuture composition and error handling** ★ (advanced): supplyAsync, thenApply and thenCompose, allOf and anyOf, Exception handling, Choosing executors.
- **Fork/join and work stealing** (advanced): Divide and conquer, RecursiveTask, Work stealing.
- **ConcurrentHashMap internals** ★ (advanced): Bin locking, compute and merge, Weakly consistent views, Size estimates.
- **BlockingQueue and producer-consumer** ★ (advanced): ArrayBlockingQueue, LinkedBlockingQueue, Producer and consumer, Back pressure.
- **Atomic classes and compare-and-set** ★ (advanced): AtomicInteger and AtomicReference, Compare-and-set, ABA problem.
- **LongAdder and contention** (expert): LongAdder, Contention, False sharing.
- **ReentrantLock, ReadWriteLock, StampedLock and Condition** ★ (advanced): ReentrantLock, tryLock and fairness, ReadWriteLock, StampedLock, Condition.
- **CountDownLatch, CyclicBarrier, Phaser and Semaphore** ★ (advanced): CountDownLatch, CyclicBarrier, Semaphore, Phaser.
- **Classic exercises: bounded buffer, ordered printing, dining philosophers** ★ (advanced): Bounded buffer, Print odd and even in order, Dining philosophers, Rate limiter.
- **CopyOnWriteArrayList, skip lists and other concurrent collections** ★ (advanced): CopyOnWriteArrayList, ConcurrentLinkedQueue, ConcurrentSkipListMap.

### Virtual threads and structured concurrency

- **Virtual threads** ★ (advanced): Creating them, Per-task executor, Carrier threads, Blocking is cheap.
- **Platform compared with virtual threads, and when not to use them** ★ (advanced): IO-bound and CPU-bound, No pooling, Memory cost, When not to use them.
- **Pinning, and what changed in Java 24** ★ (expert): What pins a carrier, synchronized before and after 24, Native calls, Finding pinning with JFR.
- **Limiting concurrency with semaphores instead of pools** (advanced): Semaphores, Protecting databases and APIs.
- **Scoped values** (advanced): Binding, Inheritance by child tasks, Compared with ThreadLocal.
- **Structured concurrency** (expert): Task scopes, Failure and cancellation, Preview status.
- **Virtual threads compared with reactive code** (advanced): Thread per request, Reactive pipelines, Back pressure, Migration choices.

### Inside the JVM

- **Bytecode and class files** (advanced): class file structure, javap, Stack machine.
- **Class loading, linking, initialization and class loaders** ★ (advanced): Loading, linking, initialization, Loader hierarchy, Parent delegation, Custom loaders.
- **ClassNotFoundException compared with NoClassDefFoundError** (advanced): ClassNotFoundException, NoClassDefFoundError, Finding the missing jar.
- **Heap, stacks, metaspace and other memory areas** ★ (core): Heap, Thread stacks, Metaspace, Code cache, Off-heap.
- **Object layout and compact object headers** (expert): Object headers, Compressed pointers, Compact headers, Measuring size.
- **JIT compilation, inlining and escape analysis** (expert): Interpreter, C1, C2, Inlining, Escape analysis, Deoptimization.
- **Reflection and method handles** (advanced): Reading members, Invoking methods, Method handles, Access rules.
- **Annotations and annotation processing** (core): Built-in annotations, Custom annotations, Retention and target, Annotation processors.
- **Dynamic proxies and how frameworks use them** (advanced): Dynamic proxy, Interface and class proxies, Why self-calls skip them.
- **Foreign Function and Memory API** (expert): Memory segments, Calling native code, Replacing JNI.
- **Faster startup: class data sharing and ahead-of-time caches** (expert): Class data sharing, AOT cache, Training runs.
- **Native images with GraalVM** (expert): Closed world, Reflection config, Trade-offs.
- **Class-File API** (expert): Reading classes, Writing classes.
- **Java agents and instrumentation** (expert): premain and agentmain, Byte-code changes, How monitoring tools use them.
- **Vector API** (expert): SIMD basics, Incubator status.

### Garbage collection and performance

- **Reachability, GC roots and generations** ★ (core): Reachability, GC roots, Young and old generation, Minor and full collections.
- **Strong, soft, weak and phantom references** (advanced): Strong, Soft, Weak, Phantom, Cleaner.
- **Serial, Parallel, G1, ZGC and Shenandoah** ★ (advanced): Serial, Parallel, G1, ZGC, Shenandoah, Choosing one.
- **Recent GC changes: generational ZGC and G1 as default everywhere** (expert): Generational ZGC, G1 as default everywhere, Generational Shenandoah.
- **Heap sizing and common JVM flags** (advanced): Xms and Xmx, Metaspace limits, Percentage flags, Heap dump on error.
- **JVM memory and CPU limits in containers** (advanced): Container awareness, Memory beyond the heap, CPU limits and pool sizes, OOM kills.
- **Reading GC logs** (expert): Turning logs on, Pause times, Allocation rate, Tuning loop.
- **Memory leaks and the kinds of OutOfMemoryError** ★ (advanced): Heap space, Metaspace, Unbounded caches, Listener and ThreadLocal leaks.
- **Heap dumps and leak analysis** ★ (advanced): Taking a dump, Dominator tree, Finding the leak path.
- **Thread dumps and stuck applications** ★ (advanced): Taking a dump, Reading states, Spotting deadlocks, Virtual thread dumps.
- **Java Flight Recorder and Mission Control** (expert): Recording, Events, Reading in Mission Control.
- **CPU and allocation profiling, async-profiler** (expert): Sampling, Flame graphs, Allocation profiles.
- **jcmd, jstack, jmap and jstat** (advanced): jcmd, jstack, jmap, jstat.
- **Benchmarking with JMH** (expert): Warm-up, Dead code removal, Forks.

### Modules, packaging and build tools

- **JAR files and manifests** (foundation): Creating a jar, Manifest, Executable jars.
- **Maven lifecycle, dependencies and scopes** (core): POM, Lifecycle phases, Dependency scopes, Plugins, Multi-module projects.
- **Gradle basics** (core): Build file, Tasks, Dependency configurations.
- **Dependency conflicts and version management** (advanced): Dependency tree, Version conflicts, BOM files.
- **Checking dependencies for known vulnerabilities** (advanced): Vulnerability scans, Update policy, SBOM.
- **Java modules: requires, exports, opens** (advanced): requires, exports, opens, Unnamed module.
- **ServiceLoader and plugins** (advanced): Service interface, Provider registration.
- **jlink, and jpackage from 16** (expert): Custom runtime, Native installers.
- **Logging with SLF4J and Logback** (core): SLF4J API, Levels, Logback config, Structured logs and trace ids.

### Testing Java code

- **Unit tests with JUnit 5 and 6** (foundation): Test methods, Lifecycle hooks, Assertions, Nested tests.
- **Readable assertions with AssertJ** (core): Fluent assertions, Collection checks, Exception checks.
- **Parameterized tests** (core): Value sources, Method sources.
- **Mocks and stubs with Mockito** (core): Mocks and stubs, Verifying calls, Argument captors, Over-mocking.
- **Writing testable code** (core): Dependency injection by hand, Seams, Clocks and randomness.
- **Coverage tools and their limits** (core): Line and branch coverage, What coverage misses, Mutation testing.
- **Testing concurrent code** (expert): Repeatable timing, Latches in tests, Stress testing.

### Security in Java code

- **Input validation and secure coding habits** (core): Validating input, Least privilege, Secrets out of code, Injection risks.
- **Unsafe deserialization** (advanced): Why it is risky, Filters, Safer formats.
- **Hashing, encryption and the Java crypto APIs** (advanced): Hashes and password hashing, Symmetric encryption, Public keys and signatures.
- **Keystores, certificates and TLS** (advanced): Keystores and truststores, Certificates, Fixing TLS handshake errors.
- **Key derivation API** (expert): What a KDF does, Using the API.
- **Post-quantum algorithms, and post-quantum TLS in 27** (expert): ML-KEM and ML-DSA, Hybrid TLS.

## Spring and Spring Boot

### Container and dependency injection

- **What Spring and Spring Boot are for** ★ (foundation): Framework and Boot compared, Inversion of control, Dependency injection idea.
- **Beans and the application context** ★ (foundation): Bean definition, BeanFactory and ApplicationContext, Container startup.
- **Constructor, setter and field injection** ★ (foundation): Constructor injection, Setter injection, Field injection and its problems, Optional dependencies.
- **Component scanning and stereotypes** ★ (foundation): @Component, @Service, @Repository, @Controller, Scan base packages.
- **@Configuration and @Bean** (foundation): @Bean methods, Full and lite mode, @Import.
- **Choosing between beans of one type** (core): @Primary, @Qualifier, Injecting lists and maps, @Fallback.
- **Bean scopes** ★ (core): Singleton, Prototype, Request and session, Prototype inside singleton.
- **Bean lifecycle** ★ (core): Instantiate and populate, @PostConstruct and @PreDestroy, Aware interfaces, Lazy beans.
- **Bean and bean factory post-processors** (advanced): BeanPostProcessor, BeanFactoryPostProcessor, Where proxies are added.
- **Circular dependencies** (advanced): Why they happen, Why Boot fails fast, Ways to break them.
- **Application events** (core): Publishing events, @EventListener, @TransactionalEventListener, Ordering and async listeners.
- **Spring Expression Language and resources** (advanced): @Value expressions, SpEL basics, Resource loading, Validation and type conversion.
- **Registering beans in code** (expert): BeanRegistrar, Conditional registration.
- **Design patterns inside Spring** ★ (core): Singleton and factory, Proxy, Template method, Observer and strategy.

### Spring Boot fundamentals and configuration

- **Creating and running a Boot app** (foundation): Spring Initializr, @SpringBootApplication, Running the jar, Embedded server.
- **Starters and dependency management** ★ (foundation): Starter poms, Bill of materials, Modular starters in Boot 4, Overriding versions.
- **How auto-configuration works** ★ (advanced): Conditions, @ConditionalOnMissingBean, Reading the conditions report, Excluding auto-configuration.
- **Writing your own starter** (expert): AutoConfiguration imports file, Configuration metadata, Testing with a context runner.
- **Properties, YAML and binding** (foundation): application.properties and YAML, @Value, @ConfigurationProperties, Validation of properties.
- **Where configuration comes from, in order** (core): Environment variables, Command line, Config files and imports, Relaxed binding.
- **Profiles** (foundation): Profile files, @Profile, Profile groups.
- **Secrets and external configuration** (advanced): No secrets in the repo, Config trees, Vault and cloud secret stores.
- **Startup hooks and failure analysis** (core): ApplicationRunner and CommandLineRunner, Startup failure messages, Startup timing.
- **Logging in Boot** (core): Log levels, Logback settings, Structured logging, Log correlation ids.
- **Developer tools and local services** (foundation): DevTools restart, Docker Compose support, Service connections.

### Proxies and AOP

- **Aspect-oriented concepts** (core): Aspect, Advice types, Pointcuts, Join points.
- **How Spring proxies work** ★ (advanced): JDK and CGLIB proxies, Self-invocation, Final and private methods.
- **Writing a custom aspect** (advanced): @Around, Custom annotation, Ordering aspects, Logging and timing example.

### REST APIs with Spring MVC

- **How a request travels through MVC** ★ (core): DispatcherServlet, Handler mapping, Message conversion, Servlet container threads.
- **Controllers and request mapping** ★ (foundation): @RestController and @Controller, Path and query parameters, Request body, ResponseEntity and status codes.
- **DTOs, JSON and serialization** (foundation): Keep entities out of responses, Jackson annotations, Jackson 3 changes, Date formats.
- **Request validation** (core): Bean Validation, @Valid and @Validated, Custom validators, Validation errors.
- **Error handling and Problem Details** ★ (core): @ExceptionHandler, @ControllerAdvice, Problem Details format, Unhandled errors as problems.
- **Filters and interceptors** ★ (core): Servlet filters, HandlerInterceptor, Which runs when.
- **Pagination, idempotency and API design in Spring** (core): Pageable requests, Idempotent methods, Idempotency keys, Caching headers and ETags.
- **API versioning** (advanced): Version by path, header or parameter, Version attribute on mappings, Client support, Retiring versions.
- **API documentation with OpenAPI** (core): springdoc, Describing errors, Generating clients.
- **File upload, download and streaming** (core): Multipart upload, Size limits, Streaming responses, Server-sent events.
- **CORS** (core): Preflight requests, Global and per-controller rules.
- **Async request handling** (expert): Returning futures, Async timeouts.
- **HTTP and servlet basics under MVC** (foundation): Methods and status codes, Headers, Servlet and thread per request.
- **Layering a service: controller, service, repository** ★ (foundation): Layer responsibilities, Package by feature, Hexagonal style.
- **Message converters and content negotiation** (core): Accept and content type, Custom converters.

### Calling other services

- **RestClient** (core): Fluent requests, Error handling, Interceptors, Timeouts.
- **RestTemplate and moving off it** (core): Where it is still used, Deprecated in Boot 4.2, Migrating calls.
- **Declarative HTTP interface clients** (advanced): @HttpExchange interfaces, @ImportHttpServices groups, Compared with OpenFeign.
- **WebClient** (advanced): Non-blocking calls, Using it from MVC, Streaming responses.
- **Timeouts, retries and connection pools** ★ (advanced): Connect and read timeouts, Retry with backoff, Connection pooling, Blocking unsafe addresses.

### JDBC and transactions

- **DataSource and connection pooling** (core): HikariCP settings, Multiple data sources, Lazy connections.
- **JdbcTemplate and JdbcClient** (core): Queries and row mapping, Named parameters, Batch updates.
- **@Transactional basics** ★ (core): Where to put it, Commit and rollback, Read-only transactions, Programmatic transactions.
- **Propagation and isolation** ★ (advanced): REQUIRED and REQUIRES_NEW, NESTED and the rest, Isolation levels, Unexpected rollback errors.
- **Transaction pitfalls** ★ (advanced): Self-invocation, Checked exceptions do not roll back, Long transactions, Remote calls inside transactions.
- **Schema migrations** (core): Flyway, Liquibase, Zero-downtime changes.

### JPA, Hibernate and Spring Data

- **ORM, JPA, Hibernate and Spring Data JPA** ★ (foundation): What each one is, When plain SQL is better, Entity basics, Id generation.
- **Repositories and query methods** ★ (foundation): JpaRepository, Derived queries, @Query and native queries, Projections, Paging and slices.
- **Entity relationships** ★ (core): One to many and many to one, Many to many, Cascades and orphan removal, Owning side.
- **Lazy and eager loading** ★ (core): Fetch types, LazyInitializationException, Open session in view.
- **The N+1 query problem** ★ (advanced): Spotting it in logs, Join fetch, Entity graphs, Batch size.
- **Persistence context and entity states** ★ (advanced): Entity states, Dirty checking, Flush, merge and persist, First-level cache.
- **Optimistic and pessimistic locking** ★ (advanced): @Version, Lock modes, Handling conflicts.
- **Specifications and dynamic queries** (advanced): Specifications, Criteria and Querydsl, Filtering and sorting safely.
- **Second-level and query caches** (expert): When it helps, Providers, Invalidation risks.
- **Bulk writes and large reads** (advanced): JDBC batching, Bulk updates, Streaming results, Keyset pagination.
- **Auditing and soft deletes** (core): Created and modified fields, Soft delete choices.
- **Ahead-of-time repositories** (expert): Generated query code, Turning it off.

### Caching and other data stores

- **Spring's cache annotations** ★ (core): @Cacheable, @CacheEvict and @CachePut, Keys and conditions.
- **Redis with Spring** (core): Redis as a cache, Expiry, Cache stampede, Sessions and locks.
- **Spring Data MongoDB** (core): Documents and repositories, Queries and indexes, Transactions.
- **Search and vector stores** (advanced): Elasticsearch, Vector search methods, pgvector.
- **R2DBC** (expert): Reactive database access, Trade-offs.
- **Spring Data REST** (expert): Exposing repositories, Why many teams avoid it.

### Spring Security

- **The security filter chain** ★ (core): SecurityFilterChain bean, Lambda configuration, Order of filters, Several chains.
- **Authentication compared with authorization** ★ (foundation): Principal and authorities, 401 and 403, SecurityContext.
- **Users and password storage** (core): UserDetailsService, PasswordEncoder, Form and basic login.
- **Authorization rules** ★ (core): authorizeHttpRequests, @PreAuthorize, Roles and authorities, Object-level checks.
- **JWT and resource servers** ★ (advanced): Token structure, Validating tokens, Expiry and refresh, Revocation trade-offs.
- **OAuth2 and OpenID Connect login** ★ (advanced): Authorization code with PKCE, Client credentials, OAuth2 client, Scopes.
- **CSRF, sessions and CORS rules** ★ (core): When CSRF matters, SPA setup, Session fixation, Stateless APIs.
- **Authorization Server** (expert): Issuing tokens, Client registration, When to buy instead.
- **Multi-factor login and passkeys** (expert): Multi-factor authentication, Passkeys, One-time token login.
- **Hardening a Spring app** (advanced): Security headers, Actuator exposure, Injection and request forgery, Dependency updates.

### Testing Spring applications

- **Unit tests compared with Spring tests** ★ (foundation): Testing without Spring, Test pyramid, Spring TestContext caching.
- **@SpringBootTest** (core): Full context tests, Web environment options, Test properties and profiles.
- **Test slices** ★ (core): @WebMvcTest, @DataJpaTest, @JsonTest and others.
- **MockMvc and RestTestClient** (core): MockMvc, RestTestClient, Asserting JSON, WebTestClient.
- **Replacing beans in tests** (core): @MockitoBean, @MockitoSpyBean, Moving off @MockBean, Test configuration.
- **Testcontainers** (advanced): Real database in tests, @ServiceConnection, Reusing containers.
- **Testing security rules** (advanced): @WithMockUser, JWT test support.
- **Test data and transactions in tests** (core): SQL scripts, Rollback after tests, Cleaning up.
- **Contract and architecture tests** (expert): Spring Cloud Contract, ArchUnit, Module tests.

### Actuator, monitoring and health

- **Actuator endpoints** ★ (core): Health and info, Exposing endpoints safely, Custom endpoints.
- **Health checks and Kubernetes probes** (core): Health indicators, Liveness and readiness, Health groups.
- **Metrics with Micrometer** (core): Counters, timers and gauges, Custom metrics, Prometheus, Tag cardinality.
- **Distributed tracing and OpenTelemetry** (advanced): Trace and span ids, Context propagation, OTLP export, Semantic conventions.
- **Troubleshooting a slow Spring app** ★ (advanced): Slow queries, Exhausted pools, Memory growth, Thread and heap dumps from Actuator.

### Async work, scheduling and concurrency

- **@Async and task executors** ★ (core): Enabling async, Executor configuration, Exceptions in async methods, Context propagation.
- **Scheduled tasks** (core): @Scheduled, Cron expressions, Running on many instances, Distributed locks.
- **Virtual threads in Spring Boot** ★ (advanced): Turning them on, What changes for Tomcat, Pool limits still matter.
- **Thread safety in singleton beans** ★ (advanced): Stateless services, Shared mutable fields, ThreadLocal in request threads.
- **Retry and concurrency limits in Spring** (advanced): @Retryable, @ConcurrencyLimit, RetryTemplate, Moving off Spring Retry.

### Messaging with Spring

- **Queues and topics in a Spring app** (core): Sync compared with async calls, Queue and topic, At least once delivery.
- **Spring for Apache Kafka** ★ (advanced): KafkaTemplate, @KafkaListener, Consumer groups and offsets, Serialization.
- **Retries, dead letters and idempotent consumers** ★ (advanced): Error handlers, Dead letter topics, Idempotent processing, Exactly-once limits.
- **RabbitMQ and AMQP** (core): Exchanges and queues, Listeners and acknowledgements, AMQP 1.0 support.
- **JMS** (expert): JmsClient, Legacy brokers.
- **Publishing events reliably (outbox)** ★ (advanced): The dual write problem, Outbox table, Change data capture.
- **Kafka share consumers** (expert): Queue-style consumption, Current limits.

### Microservices with Spring Cloud

- **Monolith, modular monolith and microservices** ★ (core): Trade-offs, Service boundaries, When not to split.
- **Spring Modulith** (advanced): Application modules, Verifying boundaries, Event publication log.
- **Central configuration** (core): Config server, Refreshing values, Kubernetes config instead.
- **Service discovery and load balancing** ★ (core): Eureka and Consul, Client-side load balancing, Kubernetes services instead.
- **API gateway** ★ (advanced): Spring Cloud Gateway, Routes and filters, Rate limiting, Central authentication.
- **Circuit breakers, bulkheads and rate limits** ★ (advanced): Resilience4j, Circuit states, Bulkheads, Fallbacks.
- **Data consistency across services** ★ (advanced): Sagas, Compensation, Why two-phase commit is rare.
- **OpenFeign** (core): Feign clients, Error decoding, Moving to HTTP interfaces.
- **Spring Cloud Stream and functions** (expert): Binders, Function-style consumers.

### Reactive Spring

- **Reactive programming and Project Reactor** (advanced): Mono and Flux, Backpressure, Operators, Schedulers.
- **Spring WebFlux** (advanced): Annotated and functional endpoints, Never block the event loop, When to choose it.
- **Testing and debugging reactive code** (expert): StepVerifier, WebTestClient, Reading reactive stack traces.
- **WebSockets and STOMP** (advanced): Handshake, Messaging over STOMP, Scaling connections.

### Batch and integration

- **Spring Batch jobs and steps** (core): Jobs and steps, Readers, processors, writers, Chunk processing, In-memory default in Boot 4.
- **Restarts, skips and scaling batch jobs** (advanced): Restartability, Skip and retry, Partitioning, Parallel steps.
- **Spring Integration** (expert): Channels and endpoints, File and FTP adapters.

### GraphQL and gRPC

- **Spring for GraphQL** (advanced): Schema and resolvers, Batch loading, Security and limits.
- **gRPC in Spring Boot** (advanced): Protocol buffers, Server and client setup, Streaming calls.

### Packaging, performance and running in production

- **Jars and container images** (core): Executable jar, Layered jars, Buildpacks, Dockerfile choices.
- **Sizing a Spring app in a container** (advanced): Memory settings, CPU limits and pools, Graceful shutdown.
- **Faster startup: AOT, caches and native images** (expert): Ahead-of-time processing, Class data sharing and AOT cache, GraalVM native image, Lazy initialization.
- **Performance tuning a Spring service** ★ (advanced): Thread and connection pools, Caching, Query tuning, Load testing.
- **Releasing safely** (advanced): Rolling and canary releases, Feature flags, Backward-compatible database changes.

### Spring AI

- **ChatClient basics** (core): Model providers, Prompts and templates, Structured output, Streaming replies.
- **Retrieval augmented generation with Spring AI** (advanced): Embeddings, Vector stores, Loading documents, Advisors.
- **Tool calling and MCP** (advanced): Tool calling, MCP server, MCP client, Limiting what tools can do.
- **Running AI features safely** (expert): Cost and token limits, Guardrails, Evaluating answers, Observability for model calls.

### Versions and upgrades

- **Moving from Boot 2 to Boot 3** (core): Java 17 baseline, javax to jakarta, Security configuration changes.
- **Moving from Boot 3 to Boot 4** (advanced): Modular starters, Jackson 3, Removed Undertow, Test changes, Renamed properties.
- **What 4.1 and 4.2 added** (advanced): gRPC support, Async context propagation, AMQP 1.0, RestTemplate deprecated.
- **Null safety with JSpecify** (expert): Nullness annotations, Checking them in the build.

## Databases

### Relational model and SQL basics

- **What a database does and the main kinds** (foundation): Why not plain files, Relational and non-relational, Client and server, Choosing a kind of store.
- **Tables, rows, columns and keys** ★ (foundation): Primary key, Foreign key, Unique key, Natural and surrogate keys.
- **Creating and changing data** (foundation): CREATE and ALTER, INSERT, UPDATE, DELETE, DELETE, TRUNCATE and DROP, Upsert.
- **SELECT, filtering and sorting** ★ (foundation): WHERE, ORDER BY, LIMIT, DISTINCT, LIKE and IN.
- **NULL and three-valued logic** (foundation): IS NULL, NULL in comparisons, COALESCE, NULL in aggregates and NOT IN.
- **Choosing data types** (foundation): Numbers and money, Text, Dates and time zones, Booleans and enums, UUIDs as keys.
- **Constraints and integrity** (core): NOT NULL, CHECK, Foreign key actions, Deferrable constraints.
- **SQL compared with an ORM** (core): What the ORM writes, When to drop to SQL, Logging generated SQL.

### Querying with SQL

- **Joins** ★ (foundation): Inner join, Left, right and full joins, Self join, Cross join, Join conditions compared with filters.
- **The order a query is evaluated in** ★ (core): FROM and WHERE, GROUP BY and HAVING, SELECT and ORDER BY, Why aliases fail in WHERE.
- **Aggregation and grouping** ★ (foundation): COUNT, SUM, AVG, GROUP BY, HAVING compared with WHERE, Conditional aggregation.
- **Subqueries and set operations** (core): Scalar and correlated, EXISTS compared with IN, UNION and UNION ALL, INTERSECT and EXCEPT.
- **CASE and common functions** (foundation): CASE, String functions, Date and time functions, Casting.
- **Common table expressions** ★ (core): WITH queries, Recursive queries, Readability.
- **Window functions** ★ (core): ROW_NUMBER, RANK, DENSE_RANK, PARTITION BY, Running totals, LAG and LEAD, Frames.
- **Classic SQL interview exercises** ★ (core): Second highest salary, Find and remove duplicates, Top N per group, Gaps and streaks, Pivot rows to columns.
- **Views, functions, procedures and triggers** (core): Views, Materialized views, Stored procedures, Triggers and their risks.
- **MERGE, temporary tables and bulk logic** (advanced): MERGE and upsert, Temporary tables, Set based compared with row by row.

### Data modelling

- **Entities and relationships** (foundation): One to one, One to many, Many to many and junction tables, ER diagrams.
- **Normalization** ★ (core): First, second and third normal form, Anomalies, BCNF.
- **Denormalizing on purpose** (advanced): Read-heavy shortcuts, Derived columns, Keeping copies in step.
- **Common schema patterns** (advanced): Soft delete, Audit history, Multi-tenant data, Hierarchies, Money and ledgers.
- **Event sourcing and read models** (expert): Events as the record, CQRS and read models, When it is too much.
- **Schema design exercises** ★ (advanced): Model an online shop, Model a booking system, Model a social feed, Explain your keys and indexes.
- **Archiving and data retention** (expert): Archiving old rows, Retention rules, Deleting personal data.

### Indexes

- **How an index works** ★ (core): B-tree structure, Index compared with full scan, Cost on writes, Primary key indexes.
- **Composite indexes and column order** ★ (advanced): Leftmost prefix, Equality before range, Indexes for sorting, Redundant indexes.
- **Clustered, covering and index-only access** ★ (advanced): Clustered and non-clustered, Covering indexes, Index-only scans.
- **Why an index is not used** ★ (advanced): Functions on columns, Type mismatches, Leading wildcards, Low selectivity, Stale statistics.
- **Partial, expression and other index types** (advanced): Partial indexes, Expression indexes, Hash, GIN and GiST, BRIN.
- **Adding indexes safely in production** (advanced): Concurrent builds, Finding unused indexes, Index bloat.

### Query performance

- **Reading query plans** ★ (advanced): EXPLAIN and EXPLAIN ANALYZE, Scan types, Row estimates, Buffers.
- **Finding and fixing slow queries** ★ (advanced): Slow query log, pg_stat_statements, Rewriting queries, Measuring before and after.
- **How joins run** (expert): Nested loop, Hash join, Merge join.
- **Pagination at scale** (advanced): Offset and its cost, Keyset pagination, Counting rows.
- **N+1 and chatty data access** ★ (core): What causes it, Join or batch instead, Spotting it in logs.
- **Connections and pooling** (advanced): Cost of a connection, Pool sizing, PgBouncer and poolers.
- **Bulk inserts and updates** (advanced): Batching, COPY and load tools, Updating large tables in chunks.
- **A query tuning walkthrough** ★ (advanced): Read the plan, Add or change an index, Rewrite the query, Explain the trade-off.

### Transactions and concurrency

- **Transactions and ACID** ★ (core): Atomicity, Consistency, Isolation, Durability, Commit, rollback, savepoints.
- **Read anomalies** ★ (advanced): Dirty read, Non-repeatable read, Phantom read, Lost update, Write skew.
- **Isolation levels** ★ (advanced): Read committed, Repeatable read, Serializable, Database defaults.
- **Multi-version concurrency control** (expert): Row versions, Snapshots, Readers and writers, Long transactions.
- **Locks** ★ (advanced): Row and table locks, SELECT FOR UPDATE, SKIP LOCKED for queues, Advisory locks.
- **Deadlocks** (advanced): How they happen, Detection, Consistent ordering, Retrying.
- **Optimistic and pessimistic control** ★ (advanced): Version columns, Compare and set updates, Choosing between them, Overselling exercise.
- **Transactions across services** ★ (advanced): Two-phase commit, Sagas, Outbox, Idempotency keys.

### PostgreSQL in depth

- **Working with PostgreSQL** (foundation): psql, Schemas, Roles and grants, Sequences and identity.
- **JSON and JSONB** (core): Querying JSONB, Indexing JSONB, When a column is better.
- **Vacuum, bloat and statistics** (expert): Dead rows, Autovacuum, ANALYZE, REPACK in 19.
- **Write-ahead log and recovery** (expert): What the log guarantees, Checkpoints, Point-in-time recovery.
- **Table partitioning** (advanced): Range, list and hash, Partition pruning, Dropping old data.
- **Full-text search in PostgreSQL** (expert): tsvector and tsquery, Ranking, When to use a search engine.
- **Useful extensions** (expert): pg_stat_statements, PostGIS, pgcrypto, Foreign data wrappers.
- **What PostgreSQL 18 added** (expert): Asynchronous I/O, uuidv7, Virtual generated columns.
- **What PostgreSQL 19 added** (expert): REPACK command, ON CONFLICT DO SELECT, Plan advice, Waiting for a replica position.

### MySQL notes

- **MySQL and InnoDB** (core): Clustered primary key, Secondary index lookups, Buffer pool, Gap locks.
- **MySQL compared with PostgreSQL** (core): Default isolation, Types and SQL differences, Replication styles.

### Replication, sharding and consistency

- **Replication** ★ (advanced): Leader and follower, Synchronous and asynchronous, Failover, Multi-leader.
- **Read replicas and replication lag** ★ (advanced): Routing reads, Read your own writes, Measuring lag.
- **Sharding** ★ (advanced): Shard keys, Hash and range, Hot shards, Cross-shard queries, Resharding.
- **Consistency trade-offs and CAP** ★ (advanced): CAP, Strong and eventual consistency, Quorums.
- **Unique ids across machines** (advanced): Sequences, UUID versions, Time-ordered ids.
- **Change data capture** (expert): Logical replication, Debezium, Feeding caches and search.

### Running databases safely

- **Backup and restore** (core): Logical and physical backups, Restore drills, Recovery targets.
- **Schema changes without downtime** (advanced): Versioned migrations, Expand and contract, Locking risks of ALTER, Backfills.
- **Database security** ★ (core): SQL injection, Parameterised queries, Least privilege, Encryption at rest and in transit.
- **Monitoring a database** (advanced): Connections and locks, Cache hit ratio, Disk and vacuum alerts.
- **Managed cloud databases** (core): What the provider runs for you, RDS and Aurora and equivalents, Sizing and cost.
- **Testing against a real database** (core): Test data, Containers in tests, Rolling back between tests.

### NoSQL and MongoDB

- **NoSQL families and when to use them** ★ (core): Document, Key-value, Wide column, Graph, Compared with relational.
- **MongoDB documents and queries** (core): Documents and collections, CRUD, Operators.
- **Document modelling** (advanced): Embed or reference, Model for queries, Schema validation, Unbounded arrays.
- **MongoDB indexes and aggregation** (advanced): Compound indexes, Aggregation pipeline, Explain plans.
- **Replica sets, sharding and transactions** (advanced): Replica sets, Read and write concerns, Shard keys, Multi-document transactions.

### DynamoDB and Cassandra

- **DynamoDB keys and indexes** (advanced): Partition and sort keys, Global and local secondary indexes, Capacity and throttling.
- **Access-pattern modelling** (expert): Start from queries, Single-table design, Hot partitions.
- **Cassandra basics** (expert): Partitioning and replication, Tunable consistency, Query-first tables, Compaction.

### Redis and caching

- **Redis data types** ★ (core): Strings, Hashes, Lists, sets and sorted sets, Expiry, Valkey as an alternative.
- **Caching patterns** ★ (advanced): Cache aside, Write through and write behind, Invalidation, What not to cache.
- **Cache failure problems** ★ (advanced): Stampede, Penetration, Avalanche, Hot keys.
- **Eviction and persistence** (advanced): Eviction policies, RDB and AOF, Memory sizing.
- **Atomic work, locks and rate limits** ★ (advanced): Atomic commands, Transactions and scripts, Distributed locks and their limits, Rate limiter exercise.
- **Pub/sub and streams** (expert): Publish and subscribe, Streams and consumer groups.
- **Redis high availability** (expert): Sentinel, Cluster and hash slots.

### Search and vector databases

- **How search engines index text** (advanced): Inverted index, Analyzers and tokens, Relevance scoring.
- **Elasticsearch and OpenSearch** (advanced): Mappings, Queries and filters, Aggregations, Shards and replicas, Keeping it in sync.
- **Vector search** (advanced): Embeddings, Similarity measures, Approximate search indexes, Hybrid search.
- **pgvector and vector stores** (expert): pgvector, HNSW and IVFFlat, Choosing a vector store.

### Storage internals and other stores

- **B-trees compared with LSM trees** (expert): Pages and buffers, LSM writes and compaction, Read and write trade-offs.
- **OLTP, OLAP and warehouses** (core): Transactional and analytical work, Column stores, Star schema, ETL and ELT.
- **Time-series, graph and other stores** (advanced): Time-series data, Graph queries, Object storage for files.
- **Distributed SQL** (expert): What it solves, Trade-offs.

## Data structures and algorithms

### How much DSA, and how to practise

The counts are suggestions, not rules. Depth on each pattern matters more than the number solved.

- **If you are starting out (0 to 1 year)** ★ (foundation): Arrays, strings and hashing, Stacks, queues and linked lists, Binary search and simple trees, About 80 to 100 problems, mostly easy.
- **At 1 to 3 years** ★ (foundation): Two pointers and sliding window, Trees, heaps, BFS and DFS, Backtracking basics and one dimensional DP, About 150 problems, easy and medium.
- **At 3 to 6 years** ★ (foundation): Graphs, topological sort and union find, Knapsack and two string DP, Monotonic stack and binary search on the answer, About 150 to 200 problems, mostly medium.
- **At 6 years and up, or for a lead role** (foundation): Keep the common patterns fresh, 60 to 100 medium problems before interviews, Explain trade-offs out loud, Give more time to system design.
- **How to practise one problem** ★ (foundation): Restate it with an example, Say the simple solution first, Name the pattern before coding, Write code without autocomplete, Test empty, one item and large inputs, Solve it again after a week.
- **Recognising which pattern a question needs** ★ (core): Sorted input points to binary search or two pointers, Longest or shortest run points to a sliding window, Subarray sum points to prefix sums with a map, Next greater or smaller points to a monotonic stack, Top k or kth points to a heap, All combinations points to backtracking, Count the ways or best value points to DP, Order with prerequisites points to topological sort, Connected groups points to union find or DFS, Fewest steps points to BFS, Minimise the maximum points to binary search on the answer.

### Complexity and Java toolbox

- **Time and space complexity** ★ (foundation): Big O notation, Common growth rates, Best, average and worst case, Amortised cost, such as ArrayList add, Reading limits to choose an approach.
- **The Java classes you will use** ★ (foundation): Arrays and Arrays.sort, ArrayList and its costs, HashMap and HashSet, ArrayDeque as stack and queue, PriorityQueue, StringBuilder, Comparator for custom order.
- **Recursion and the call stack** ★ (foundation): Base case and step, Call stack depth, Recursion compared with loops, Divide and conquer.

### Arrays and ArrayList

- **Array traversal and in-place updates** ★ (foundation): Remove Duplicates from Sorted Array (easy), Remove Element (easy), Move Zeroes (easy), [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) (easy), Plus One (easy), Rotate Array (medium). *Spot it: change the array without extra space. Keep a write index and a read index.*
- **Core array questions** ★ (foundation): [Two Sum](https://leetcode.com/problems/two-sum/) (easy), [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) (easy), [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) (easy), Majority Element (easy), [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) (medium), [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) (medium), [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) (medium). *Spot it: one pass while remembering the best value so far.*
- **Numbers from 1 to n and cyclic sort** (core): [Missing Number](https://leetcode.com/problems/missing-number/) (easy), Find All Numbers Disappeared in an Array (easy), Find All Duplicates in an Array (medium), Find the Duplicate Number (medium), [First Missing Positive](https://leetcode.com/problems/first-missing-positive/) (hard). *Spot it: values fall in a known range, so each value has a home index.*
- **Matrix and grid traversal** (core): [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) (medium), [Rotate Image](https://leetcode.com/problems/rotate-image/) (medium), [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) (medium), [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) (medium), Game of Life (medium). *Spot it: walk a grid with row and column bounds, or layer by layer.*

### Strings

Strings reuse other patterns. Sliding window, hashing, stacks, tries and DP each have their string questions in those sections.

- **Strings in Java** ★ (foundation): Immutability and StringBuilder, charAt, substring and their cost, Character counts in an int array, ASCII and Unicode basics, equals and compareTo.
- **String warm-up questions** ★ (foundation): Reverse String (easy), [Valid Anagram](https://leetcode.com/problems/valid-anagram/) (easy), [Ransom Note](https://leetcode.com/problems/ransom-note/) (easy), First Unique Character in a String (easy), Longest Common Prefix (easy), Isomorphic Strings (easy), Roman to Integer (easy). *Spot it: counting characters answers most of these.*
- **Palindrome questions** ★ (core): [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) (easy), Valid Palindrome II (easy), [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) (medium), [Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) (medium). *Spot it: compare from both ends, or grow outward from each centre.*
- **Parsing and building strings** (core): Reverse Words in a String (medium), String to Integer (atoi) (medium), String Compression (medium), [Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/) (medium), Zigzag Conversion (medium), [Integer to English Words](https://leetcode.com/problems/integer-to-english-words/) (hard). *Spot it: process one character at a time and track a small state.*
- **Finding one string inside another** (expert): Find the Index of the First Occurrence in a String (easy), Repeated Substring Pattern (easy), Rabin-Karp rolling hash, Knuth-Morris-Pratt prefix table, Z algorithm. *Spot it: repeated search for a pattern, where checking every position is too slow.*

### Hashing

- **Maps and sets** ★ (foundation): How a HashMap finds a key, equals and hashCode together, Frequency maps, Seen sets, LinkedHashMap and TreeMap.
- **Hashing questions** ★ (foundation): [Group Anagrams](https://leetcode.com/problems/group-anagrams/) (medium), [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (medium), Longest Consecutive Sequence (medium), [Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) (medium), Intersection of Two Arrays (easy), Happy Number (easy). *Spot it: you keep asking whether you have seen something before.*

### Two pointers

- **Pointers from both ends** ★ (core): Two Sum II - Input Array Is Sorted (medium), [3Sum](https://leetcode.com/problems/3sum/) (medium), 3Sum Closest (medium), 4Sum (medium), [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) (medium), [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) (hard), Squares of a Sorted Array (easy). *Spot it: the input is sorted, or moving one end can only make things better or worse.*
- **Pointers moving the same way** ★ (core): [Sort Colors](https://leetcode.com/problems/sort-colors/) (medium), Is Subsequence (easy), Backspace String Compare (easy), Interval List Intersections (medium). *Spot it: partition in place, or walk two sequences together.*

### Sliding window

- **Fixed size windows** ★ (core): Maximum Average Subarray I (easy), Permutation in String (medium), [Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) (medium), [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) (hard), Sliding Window Median (hard). *Spot it: every window of size k.*
- **Windows that grow and shrink** ★ (core): [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) (medium), [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) (medium), [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) (medium), Fruit Into Baskets (medium), Max Consecutive Ones III (medium), Subarray Product Less Than K (medium), [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) (hard). *Spot it: the longest or shortest contiguous part that meets a rule.*

### Prefix sums

- **Running totals** ★ (core): Range Sum Query - Immutable (easy), Find Pivot Index (easy), Subarray Sum Equals K (medium), Contiguous Array (medium), Subarray Sums Divisible by K (medium), Range Sum Query 2D - Immutable (medium). *Spot it: many range sums, or counting subarrays with a given sum, especially with negative numbers.*
- **Difference arrays** (advanced): Car Pooling (medium), Corporate Flight Bookings (medium). *Spot it: many updates to whole ranges, read once at the end.*

### Binary search and sorting

- **Sorting algorithms** (foundation): Merge sort, Quicksort, Heap sort, Counting and bucket sort, Stability, What Arrays.sort does in Java.
- **Binary search on a sorted list** ★ (foundation): [Binary Search](https://leetcode.com/problems/binary-search/) (easy), First Bad Version (easy), Search Insert Position (easy), Find First and Last Position of Element in Sorted Array (medium), [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) (medium), Find Peak Element (medium). *Spot it: sorted data, or a yes or no test that flips only once.*
- **Rotated and unusual arrays** ★ (core): [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) (medium), [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) (medium), Time Based Key-Value Store (medium), [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) (hard). *Spot it: one half is still sorted.*
- **Binary search on the answer** ★ (advanced): Koko Eating Bananas (medium), Capacity To Ship Packages Within D Days (medium), Split Array Largest Sum (hard). *Spot it: minimise a maximum or maximise a minimum, and checking one guess is easy.*

### Linked lists

- **Linked list operations** ★ (foundation): [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) (easy), [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) (easy), Remove Duplicates from Sorted List (easy), Intersection of Two Linked Lists (easy), Compared with ArrayList. *Spot it: use a dummy head when the first node can change.*
- **Fast and slow pointers** ★ (core): [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) (easy), Middle of the Linked List (easy), Palindrome Linked List (easy), Linked List Cycle II (medium), [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) (medium), [Reorder List](https://leetcode.com/problems/reorder-list/) (medium). *Spot it: cycles, the middle, or the kth node from the end.*
- **Rewiring nodes** ★ (core): Add Two Numbers (medium), Swap Nodes in Pairs (medium), Reverse Linked List II (medium), Copy List with Random Pointer (medium), Sort List (medium), Reverse Nodes in k-Group (hard). *Spot it: keep the previous, current and next nodes in hand.*

### Stacks and queues

- **Stack and queue questions** ★ (foundation): [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) (easy), [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) (easy), [Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/) (easy), [Min Stack](https://leetcode.com/problems/min-stack/) (medium), [Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) (medium). *Spot it: the latest item must be handled first, or items are handled in arrival order.*
- **Expressions and nested input** (core): [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) (medium), Decode String (medium), Simplify Path (medium), [Asteroid Collision](https://leetcode.com/problems/asteroid-collision/) (medium), [Basic Calculator II](https://leetcode.com/problems/basic-calculator-ii/) (medium), [Basic Calculator](https://leetcode.com/problems/basic-calculator/) (hard). *Spot it: nested brackets or operators with precedence.*
- **Monotonic stack** ★ (advanced): Next Greater Element I (easy), [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) (medium), Car Fleet (medium), [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) (hard), [Number of Visible People in a Queue](https://leetcode.com/problems/number-of-visible-people-in-a-queue/) (hard). *Spot it: the next or previous larger or smaller value for every item.*

### Trees

- **Tree traversal** ★ (core): Binary Tree Inorder Traversal (easy), [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) (easy), [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) (easy), [Same Tree](https://leetcode.com/problems/same-tree/) (easy), [Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/) (easy), Diameter of Binary Tree (easy), Balanced Binary Tree (easy). *Spot it: solve both children first, then combine.*
- **Level by level** ★ (core): [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (medium), [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) (medium), Binary Tree Zigzag Level Order Traversal (medium), Populating Next Right Pointers in Each Node (medium). *Spot it: anything per level, or the shallowest node.*
- **Paths and building trees** ★ (core): Path Sum (easy), Path Sum II (medium), Path Sum III (medium), [Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) (medium), [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) (medium), All Nodes Distance K in Binary Tree (medium), [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) (hard), [Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) (hard). *Spot it: a value carried down the path, or returned up from below.*
- **Binary search trees** ★ (core): [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) (medium), [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) (medium), [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) (medium), Delete Node in a BST (medium), Balanced trees and TreeMap. *Spot it: an inorder walk gives sorted order.*
- **Segment trees and Fenwick trees** (expert): Range Sum Query - Mutable (medium), Count of Smaller Numbers After Self (hard), Segment tree build and update, Fenwick tree. *Spot it: range queries mixed with updates.*

### Heaps

- **Priority queues and top k** ★ (core): Last Stone Weight (easy), Kth Largest Element in a Stream (easy), [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (medium), [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) (medium), Top K Frequent Words (medium), Find K Pairs with Smallest Sums (medium). *Spot it: the k largest or smallest, or always taking the best next item.*
- **Merging and two heaps** ★ (advanced): Task Scheduler (medium), [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (hard), [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) (hard), Smallest Range Covering Elements from K Lists (hard). *Spot it: several sorted streams, or a running median.*

### Tries

- **Prefix trees** (advanced): [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) (medium), [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) (medium), Replace Words (medium), [Word Search II](https://leetcode.com/problems/word-search-ii/) (hard). *Spot it: many words that share prefixes.*

### Graphs

- **Graph representation, BFS and DFS** ★ (core): Adjacency list and matrix, [Flood Fill](https://leetcode.com/problems/flood-fill/) (easy), [Number of Islands](https://leetcode.com/problems/number-of-islands/) (medium), Max Area of Island (medium), [Clone Graph](https://leetcode.com/problems/clone-graph/) (medium), Number of Provinces (medium). *Spot it: things and the links between them, including grid cells.*
- **Shortest steps with BFS** ★ (core): [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) (medium), [01 Matrix](https://leetcode.com/problems/01-matrix/) (medium), [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) (medium), Surrounded Regions (medium), [Minimum Knight Moves](https://leetcode.com/problems/minimum-knight-moves/) (medium), Word Ladder (hard). *Spot it: fewest moves where every move costs the same.*
- **Ordering with prerequisites** ★ (advanced): [Course Schedule](https://leetcode.com/problems/course-schedule/) (medium), Course Schedule II (medium), Minimum Height Trees (medium), [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) (hard). *Spot it: tasks that depend on other tasks.*
- **Union find** ★ (advanced): [Number of Connected Components in an Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) (medium), [Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/) (medium), Redundant Connection (medium), Accounts Merge (medium), Most Stones Removed with Same Row or Column (medium). *Spot it: groups that keep merging.*
- **Weighted shortest paths** (advanced): Network Delay Time (medium), Path With Minimum Effort (medium), Cheapest Flights Within K Stops (medium), Swim in Rising Water (hard), Dijkstra, Bellman-Ford. *Spot it: moves with different costs.*
- **Spanning trees and harder graph ideas** (expert): Min Cost to Connect All Points (medium), Reconstruct Itinerary (hard), Critical Connections in a Network (hard), Prim and Kruskal. *Spot it: connect everything at the lowest cost, or find links that must not fail.*

### Backtracking

- **Subsets and combinations** ★ (core): [Subsets](https://leetcode.com/problems/subsets/) (medium), [Subsets II](https://leetcode.com/problems/subsets-ii/) (medium), [Combinations](https://leetcode.com/problems/combinations/) (medium), Combination Sum (medium), Combination Sum II (medium), [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) (medium). *Spot it: choose or skip each item and list every result.*
- **Permutations and placement** ★ (advanced): [Permutations](https://leetcode.com/problems/permutations/) (medium), Permutations II (medium), [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) (medium), Palindrome Partitioning (medium), Word Search (medium), N-Queens (hard), [Sudoku Solver](https://leetcode.com/problems/sudoku-solver/) (hard). *Spot it: try a choice, check the rules, undo it.*

### Greedy and intervals

- **Intervals** ★ (core): [Meeting Rooms](https://leetcode.com/problems/meeting-rooms/) (easy), [Merge Intervals](https://leetcode.com/problems/merge-intervals/) (medium), [Insert Interval](https://leetcode.com/problems/insert-interval/) (medium), [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) (medium), [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) (medium), Minimum Number of Arrows to Burst Balloons (medium). *Spot it: start and end pairs. Sort them first.*
- **Greedy choices** (core): Assign Cookies (easy), [Jump Game](https://leetcode.com/problems/jump-game/) (medium), Jump Game II (medium), Gas Station (medium), Partition Labels (medium), Hand of Straights (medium). *Spot it: the best local choice never needs to be undone. Say why before coding.*

### Dynamic programming

- **One dimensional DP** ★ (core): [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (easy), Min Cost Climbing Stairs (easy), [House Robber](https://leetcode.com/problems/house-robber/) (medium), [House Robber II](https://leetcode.com/problems/house-robber-ii/) (medium), [Decode Ways](https://leetcode.com/problems/decode-ways/) (medium), [Word Break](https://leetcode.com/problems/word-break/) (medium), Recursion with memory, then a table. *Spot it: the answer for n is built from smaller answers.*
- **Grid DP** ★ (core): [Unique Paths](https://leetcode.com/problems/unique-paths/) (medium), Minimum Path Sum (medium), Maximal Square (medium), Triangle (medium). *Spot it: move through a grid collecting a best or a count.*
- **Knapsack patterns** ★ (advanced): [Coin Change](https://leetcode.com/problems/coin-change/) (medium), Coin Change II (medium), [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) (medium), Target Sum (medium), [Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) (medium), Perfect Squares (medium). *Spot it: pick items to reach a total.*
- **Sequences and two strings** ★ (advanced): [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) (medium), [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) (medium), [Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) (medium), Edit Distance (medium), Interleaving String (medium), Distinct Subsequences (hard). *Spot it: compare two sequences position by position.*
- **Buy, sell and other state machines** (advanced): Best Time to Buy and Sell Stock II (medium), Best Time to Buy and Sell Stock with Cooldown (medium), Best Time to Buy and Sell Stock with Transaction Fee (medium), Best Time to Buy and Sell Stock III (hard). *Spot it: a small set of states that change step by step.*
- **Tree, interval and bitmask DP** (expert): House Robber III (medium), Burst Balloons (hard), Regular Expression Matching (hard), Longest Increasing Path in a Matrix (hard), Partition to K Equal Sum Subsets (medium), Digit DP. *Spot it: the state is a subtree, a range or a set of used items.*

### Bits and maths

- **Bit manipulation** (core): AND, OR, XOR and shifts, [Single Number](https://leetcode.com/problems/single-number/) (easy), [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) (easy), [Counting Bits](https://leetcode.com/problems/counting-bits/) (easy), [Reverse Bits](https://leetcode.com/problems/reverse-bits/) (easy), [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) (medium). *Spot it: pairs that cancel with XOR, or small sets stored as bits.*
- **Number questions** (core): Palindrome Number (easy), [Sqrt(x)](https://leetcode.com/problems/sqrtx/) (easy), [Pow(x, n)](https://leetcode.com/problems/powx-n/) (medium), Count Primes (medium), Greatest common divisor, Modular arithmetic.

### Design a data structure

- **LRU cache and other design-a-structure questions** ★ (advanced): [LRU Cache](https://leetcode.com/problems/lru-cache/) (medium), [Design Hit Counter](https://leetcode.com/problems/design-hit-counter/) (medium), Design Twitter (medium), LFU Cache (hard), [All O`one Data Structure](https://leetcode.com/problems/all-oone-data-structure/) (hard), Design a hash map from scratch. *Spot it: each operation has a required cost. Combine a map with a list, heap or deque.*

## Code design

### Design principles

- **Readable code** (foundation): Naming, Small functions, Comments that explain why, Errors and edge cases, Code smells.
- **SOLID principles** ★ (core): Single responsibility, Open for extension, Liskov substitution, Interface segregation, Dependency inversion.
- **DRY, KISS, YAGNI and coupling** (core): Duplication and when to allow it, Keep it simple, Cohesion and coupling, Composition over inheritance, Law of Demeter.
- **Refactoring safely** (core): Tests before changes, Common refactorings, Legacy code, Small reviewable steps.
- **Class and sequence diagrams** (core): Class relationships, Sequence diagrams, State diagrams.

### Design patterns

- **Creational patterns** ★ (core): Singleton and its problems, Factory method, Abstract factory, Builder, Prototype.
- **Structural patterns** (advanced): Adapter, Decorator, Facade, Proxy, Composite, Flyweight, Bridge.
- **Behavioural patterns** ★ (advanced): Strategy, Observer, Template method, State, Command, Chain of responsibility, Iterator.
- **Patterns you already use in Java and Spring** (advanced): Proxy in AOP and transactions, Template classes, Factory in the container, Observer with events.

### Low-level design rounds

- **How to run a design round** ★ (core): Ask what is in scope, List the entities and actions, Sketch classes and interfaces, Walk through one flow, Cover concurrency and errors.
- **Starter design problems** ★ (core): Parking lot, Library system, Vending machine, Tic-tac-toe, Deck of cards, Logger.
- **Common design problems** ★ (advanced): Elevator system, Splitting shared expenses, Movie ticket booking, Food delivery order flow, Snake and ladder, Chess.
- **Designs with concurrency** ★ (advanced): Rate limiter, LRU cache with expiry, Thread-safe queue, Job scheduler, Connection pool, Pub-sub in memory.
- **Machine coding rounds** (advanced): Working code in 60 to 90 minutes, Project layout, A few meaningful tests, Explaining what you left out.

### Application architecture

- **Layered and hexagonal architecture** (advanced): Controller, service and repository, Ports and adapters, Where business rules live, DTOs and mapping.
- **Domain-driven design basics** (expert): Ubiquitous language, Entities and value objects, Aggregates, Bounded contexts.
- **Recording design decisions** (advanced): Decision records, Trade-off tables, Revisiting a decision.

## System design

### Starting points

- **How to run a system design round** ★ (core): Clarify goals and limits, Estimate traffic and data, Define the API, Draw the data model and main flow, Find bottlenecks, State trade-offs.
- **Back of the envelope estimates** ★ (core): Requests per second, Storage growth, Bandwidth, Latency numbers to remember, Read and write ratios.
- **Scaling up and scaling out** ★ (core): Vertical and horizontal scaling, Stateless services, Session handling, Finding the slow part.
- **Latency, throughput and availability** ★ (core): Latency percentiles, Throughput, Availability in nines, Single points of failure, Redundancy.

### Building blocks

- **DNS and content delivery** (core): How DNS resolves a name, CDN caching, Push and pull CDNs, Cache headers.
- **Load balancers and reverse proxies** ★ (core): Layer 4 and layer 7, Balancing methods, Health checks, Sticky sessions, Reverse proxy.
- **Caching** ★ (core): Where to cache, Cache-aside and write-through, Expiry and invalidation, Hot keys and stampedes.
- **Choosing where data lives** ★ (core): Relational or document or key-value, Object storage for files, Search index, Replicas and shards in a design.
- **Queues and streams** ★ (advanced): Work queues, Publish and subscribe, Delivery guarantees, Back pressure, Dead letter queues.
- **API gateways and service discovery** (advanced): Routing, Authentication at the edge, Request limits, Service registry.

### Distributed systems

- **Consistency models and CAP** ★ (advanced): CAP in plain words, Strong and eventual consistency, Read your own writes, Quorums.
- **Consistent hashing** ★ (advanced): The problem with modulo, The hash ring, Virtual nodes.
- **Consensus and leader election** (expert): Why agreement is hard, Raft in outline, Leader election, Distributed locks and fencing.
- **Time, ordering and ids** (expert): Clock drift, Logical clocks, Sortable unique ids, Idempotent operations.
- **Failure handling patterns** ★ (advanced): Timeouts, Retries with backoff and jitter, Circuit breakers, Bulkheads, Graceful degradation.
- **Monolith, modular monolith and microservices** ★ (advanced): When to split, Service boundaries, Sync and async calls, Data per service, Strangler migration.
- **Multi-region and disaster recovery** (expert): Active and passive, Active and active, Recovery time and data loss targets, Failover drills.

### Design practice problems

- **First design problems** ★ (core): URL shortener, Paste sharing service, Rate limiter, Unique id service, Key-value store.
- **Feeds, chat and notifications** ★ (advanced): News feed, Chat app, Notification service, Typeahead search, Comment system.
- **Files, video and crawling** (advanced): File storage and sync, Video streaming, Photo sharing, Web crawler, Log collection.
- **Bookings, orders and payments** ★ (advanced): Ticket booking without double selling, E-commerce order flow, Payment system with idempotency, Wallet ledger, Flash sale.
- **Location and realtime** (expert): Ride hailing, Nearby places, Live leaderboard, Collaborative editing, Stock price feed.
- **Design with AI parts** (expert): Document question answering, Support assistant with handoff, Model gateway with limits and cost, Recommendation service.

## APIs, messaging and security

### HTTP and APIs

- **HTTP in depth** ★ (foundation): Methods and safety, Status codes, Headers and content types, Cookies, HTTP/2 and HTTP/3, TLS in the request path.
- **REST API design** ★ (core): Resources and URLs, Idempotency, Pagination and filtering, Versioning, Error format, OpenAPI documents.
- **gRPC, GraphQL and realtime** (advanced): gRPC and protocol buffers, GraphQL and the N+1 problem, WebSockets, Server-sent events, Webhooks.
- **Keeping an API healthy** (advanced): Rate limits, Idempotency keys, Backward compatibility, Contract tests, Deprecation.

### Kafka and messaging

- **Why use messaging** ★ (core): Decoupling and buffering, Queue compared with log, At most once, at least once, Idempotent consumers.
- **Kafka core** ★ (advanced): Topics and partitions, Producers and keys, Consumer groups and offsets, Ordering, Replication and acknowledgements.
- **Kafka in production** (expert): Rebalancing, Lag and monitoring, Retries and dead letters, Exactly-once processing, Schema changes, Running without ZooKeeper.
- **RabbitMQ and cloud queues** (advanced): Exchanges and routing, Acknowledgements, SQS and SNS, Choosing a broker.
- **Event-driven design** (expert): Outbox pattern, Sagas, Change data capture, Event versioning.

### Application security

- **Common web risks** ★ (core): OWASP Top 10, Injection, Cross-site scripting, Cross-site request forgery, Broken access control.
- **Sign-in and permissions** ★ (core): Sessions and tokens, JWT and its pitfalls, Password storage, Roles and permissions, Multi-factor sign-in.
- **OAuth 2.0 and OpenID Connect** ★ (advanced): Authorization code with PKCE, Client credentials, Access and refresh tokens, ID tokens, Single sign-on.
- **Secrets, keys and encryption** (advanced): Never commit secrets, Secret managers, Encryption at rest and in transit, Hashing and signing, Key rotation.
- **Dependency and supply chain safety** (advanced): Dependency scanning, Software bill of materials, Pinned versions and actions, Signed artifacts.
- **Threat modelling and AI app risks** (expert): Listing what can go wrong, Least privilege, Prompt injection, Limiting what tools an agent can use.

## Git, CI/CD and containers

### Linux and shell

- **Working in a shell** (foundation): Files and permissions, Pipes and redirection, grep, find, sed and awk, Processes and signals, SSH.
- **Looking into a running server** (core): top and memory use, Disk space, Ports and sockets, Logs with journalctl, curl for checks.

### Git and teamwork

- **Git every day** ★ (foundation): Commit, branch and merge, Remotes, Undoing changes, gitignore, Good commit messages.
- **Git on a team** (core): Rebase compared with merge, Conflicts, Pull requests and review, Trunk based development, Tags and releases, bisect and reflog.

### CI/CD

- **What CI and CD do** ★ (core): Build, test and package, Pipelines, stages and artifacts, Continuous delivery compared with deployment, Fast feedback.
- **GitHub Actions basics** (core): Workflows, jobs and steps, Events and filters, Runners, Using actions, Secrets and variables.
- **GitHub Actions for real projects** (advanced): Matrix builds, Caching dependencies, Reusable workflows, Environments and approvals, Build and push an image.
- **Securing workflows** (advanced): Least privilege token, Pin actions to a commit, Cloud sign-in with OIDC, Risks of pull_request_target, Workflow execution rules.
- **Pipeline design and release safety** ★ (advanced): Test stages that fit, Quality and security gates, Rolling, blue-green and canary, Feature flags, Rollback plan, Database changes in a release.
- **Jenkins and GitLab CI** (core): Jenkinsfile, GitLab pipelines, Choosing a tool.

### Docker and containers

- **What a container is** ★ (core): Images and containers, Compared with virtual machines, Namespaces and cgroups, Registries.
- **Running containers** (core): run, exec and logs, Ports and volumes, Networks, Environment settings, Cleaning up.
- **Writing good images** ★ (core): Dockerfile instructions, Layer cache, Multi-stage builds, Small base and hardened images, Non-root user, .dockerignore.
- **Compose for local work** (core): Several services in one file, Health checks and start order, Databases for development, Watch mode.
- **Java in containers** (advanced): JVM memory limits, Layered Spring Boot jars, Buildpacks, Startup time, Graceful shutdown.
- **Image scanning and signing** (advanced): Vulnerability scans, Software bill of materials, Signing images.

### Kubernetes

- **Why Kubernetes** ★ (core): Desired state, Control plane and nodes, kubectl, Namespaces.
- **Pods and workloads** ★ (core): Pods, Deployments and replica sets, StatefulSets, Jobs and CronJobs, DaemonSets.
- **Services and traffic in** ★ (advanced): Service types, Cluster DNS, Gateway API, Ingress and the retired ingress-nginx controller, Network policies.
- **Configuration and storage** (advanced): ConfigMaps, Secrets, Volumes and claims.
- **Health, resources and scaling** ★ (advanced): Liveness, readiness and startup probes, Requests and limits, Autoscaling, Rolling updates, Disruption budgets.
- **Fixing a broken workload** (advanced): describe, logs and events, CrashLoopBackOff, Image pull errors, Pending pods, Out of memory kills.
- **Helm, Kustomize and operators** (expert): Charts and values, Overlays, Custom resources and operators.
- **Cluster security** (expert): Roles and service accounts, Pod security, Admission policies.

### Infrastructure as code

- **Terraform and OpenTofu** (advanced): Providers and resources, State and remote state, Plan and apply, Modules, Drift.
- **GitOps** (expert): The repository as the source of truth, Argo CD and Flux, Promotion between environments.

## Cloud

### Cloud basics

Examples use AWS names. Azure and Google Cloud have matching services.

- **What the cloud gives you** (foundation): Regions and zones, IaaS, PaaS and serverless, Shared responsibility, Pay for what you use.
- **Accounts, identity and access** ★ (core): Users, roles and policies, Least privilege, Temporary credentials, Separate environments.
- **Cloud networking** (core): Virtual networks and subnets, Public and private subnets, Security groups, NAT and gateways, Private endpoints.

### Core services (AWS first)

- **Compute** ★ (core): EC2 and auto scaling, Containers on ECS and EKS, Lambda functions, Choosing between them.
- **Storage** (core): S3 buckets and storage classes, Block and file storage, Lifecycle rules, Signed URLs.
- **Managed data services** (core): RDS and Aurora, DynamoDB, ElastiCache, Backups and failover.
- **Queues, events and gateways** (advanced): SQS, SNS, EventBridge, API Gateway, Load balancers.
- **Serverless design** (advanced): Cold starts, Java on Lambda and SnapStart, Timeouts and retries, Step Functions.
- **Monitoring and cost** (core): CloudWatch logs and alarms, Tagging, Budgets and alerts, Common cost surprises.
- **Designing well on cloud** (expert): Reliability, Security, Cost, Performance, Operations.
- **Azure and Google Cloud equivalents** (advanced): Compute names, Data names, Identity names.

## Production engineering

### Observability

- **Logging well** (core): Levels, Structured logs, Correlation ids, What never to log.
- **Metrics and dashboards** (core): Counters, gauges and histograms, Request rate, errors and duration, Prometheus and Grafana, Micrometer.
- **Distributed tracing** (advanced): Traces and spans, OpenTelemetry, Sampling.
- **Service targets and alerts** (advanced): SLI, SLO and SLA, Error budgets, Alerts people can act on, Runbooks.

### Running a service

- **Production readiness checklist** (core): Health checks, Timeouts everywhere, Configuration and secrets, Graceful shutdown, Backups tested, Capacity headroom.
- **Releasing without surprises** (core): Small changes, Feature flags, Canary and rollback, Backward compatible migrations.
- **Handling an incident** ★ (advanced): Triage and severity, Stop the harm first, Roles and updates, Blameless review, Follow-up actions.
- **On call** (advanced): Handover, Escalation, Reducing noisy alerts.
- **Load and failure testing** (expert): Load tests, Soak and spike tests, Fault injection, Capacity planning.

### Performance work

- **Finding what is slow** ★ (core): Measure before changing, Latency percentiles, CPU, memory, disk and network, Where time goes in one request.
- **Profiling Java services** (advanced): Flight Recorder, async-profiler and flame graphs, Heap dumps, Thread dumps.
- **Common fixes** ★ (advanced): Add or fix an index, Cache the right thing, Batch and parallelise, Pool sizes, Asynchronous work.

### Production use cases

Practise each one as a story: what you saw, how you narrowed it down, what you changed.

- **An API got slow** ★ (core): Check what changed, Read traces and query plans, Find N+1 and missing indexes, Fix and verify.
- **Memory keeps growing or CPU is pegged** ★ (advanced): Take dumps safely, Find the leak or hot loop, Garbage collection logs, Pool exhaustion.
- **Duplicate orders or double charges** ★ (advanced): Why retries duplicate, Idempotency keys, Unique constraints, Reconciliation.
- **A sudden traffic spike** ★ (advanced): Rate limits, Queue and shed load, Scale out, Protect the database.
- **A dependency is failing** ★ (advanced): Timeouts and circuit breakers, Fallbacks, Retry storms, Communicating status.
- **Changing a live system** (expert): Expand and contract migrations, Backfills, Dual writes and their traps, Switching traffic gradually.
- **Fixing bad data in production** (advanced): Stop the source, Script, review and dry run, Audit trail, Prevent it again.

## AI engineering

### Working with AI tools

- **Coding assistants and agents** (foundation): Completion and chat, Agents that edit and run code, Writing a clear task, Small steps you can check.
- **Reviewing AI written code** ★ (core): Reading every change, Tests as the check, Security and licence risks, Knowing when to stop and write it yourself.
- **Giving good context** (core): Project instructions files, Relevant files and examples, Specs before code.
- **Interviews that allow AI** (core): Say what you ask and why, Check the output aloud, Debugging an unfamiliar codebase.
- **Working with several coding agents** (advanced): Plan before code, Give each agent a clear scope, Verify with tests and a second review, Keep changes small, Know the cost.

### How models work

- **Machine learning basics** (foundation): Training compared with inference, Supervised and unsupervised, Overfitting, Precision and recall.
- **Neural networks and transformers** (core): Layers and weights, Attention in plain words, Pretraining and instruction tuning, Why context length matters.
- **Tokens and embeddings** ★ (core): Tokenization, Embedding vectors, Cosine similarity, Why token counts drive cost.
- **Choosing a model** (core): Hosted compared with open weight, Small, large and reasoning models, Multimodal inputs, Benchmarks and their limits, Test on your own data.

### Building with models

- **How language models work** ★ (core): Tokens and context window, Temperature, Hallucination, Cost and latency.
- **Calling a model from code** (core): Prompts and roles, Structured output, Streaming, Retries and limits.
- **Retrieval augmented generation** ★ (advanced): Chunking, Embeddings, Vector search, Citing sources, Measuring retrieval.
- **Tool use and agents** (advanced): Function calling, Agent loops, Model Context Protocol, Human approval steps.
- **Testing AI features** (advanced): Test sets, Automated grading, Regression checks, User feedback.
- **AI features in production** (expert): Guardrails, Prompt injection defence, Caching and cost, Tracing model calls.

### Prompt and context engineering

- **Writing prompts that hold up** (foundation): Clear task and audience, Examples, Constraints and format, Testing changes against cases.
- **Structured output** (core): JSON schemas, Validating and retrying, Refusals and partial answers.
- **Managing context** ★ (advanced): What goes into the window, Trimming and summarising, Retrieval instead of stuffing, Prompt caching.
- **Memory for assistants** (advanced): Short and long term memory, What to store, Forgetting and privacy.

### Retrieval and RAG

- **Preparing documents** (advanced): Parsing PDFs and tables, Chunk size and overlap, Metadata, Keeping the index fresh.
- **Better retrieval** ★ (advanced): Keyword and vector search together, Reranking, Query rewriting, Filtering by metadata.
- **RAG over private data** ★ (advanced): Per-user access checks, Citations, Saying when the answer is not there, Deleting data on request.
- **Measuring retrieval and answers** ★ (advanced): Recall and precision at k, Groundedness, Answer relevance, Building a test set.
- **Agentic and graph retrieval** (expert): Multi step retrieval, Knowledge graphs, Long context compared with retrieval.

### Agents and MCP

- **Agent loops and patterns** ★ (advanced): A single loop with tools, Fixed workflows compared with agents, Routing and parallel steps, Stop conditions.
- **Designing tools for agents** ★ (advanced): Clear names and arguments, Small, safe actions, Useful error messages, Idempotency.
- **Model Context Protocol** (advanced): Servers, clients and tools, Resources and prompts, Local and remote transports, Authorization.
- **What the 2026 MCP specification changed** (expert): Stateless requests, Tasks as an extension, Authorization hardening, Deprecated features. *Version 2026-07-28 of the specification.*
- **Multi-agent systems** (expert): Orchestrator and workers, Sharing state, When one agent is enough, Cost of coordination.
- **Running agents safely** (advanced): Sandboxes, Permissions and approvals, Long running tasks and retries, Audit trails.
- **Agent frameworks** (advanced): Provider SDKs, Graph based frameworks, Spring AI for Java, When plain code is better.

### Evals and observability

- **Designing evals** ★ (advanced): Golden examples, Code based checks, Model graded checks, Human review, Tracking scores over releases.
- **Evaluating agents** (advanced): Task success, Tool call accuracy, Cost and steps per task, Replaying traces.
- **Watching AI features in production** (advanced): Tracing every model call, Token and latency dashboards, User feedback, Catching quality drift.

### Serving, cost and speed

- **Latency and cost control** ★ (core): Streaming, Prompt and response caching, Batch jobs, Choosing a smaller model, Budgets per user.
- **Model gateways and fallbacks** (advanced): Routing between providers, Rate limits and retries, Fallback models, Keys and logging.
- **Serving open models** (expert): Inference servers such as vLLM, Quantization, GPU memory and throughput, Batching.

### Fine-tuning

- **Prompt, retrieval or fine-tune** ★ (advanced): What each one fixes, Cost of keeping a tuned model, Trying cheaper options first.
- **Fine-tuning basics** (expert): Preparing training data, LoRA, Distillation, Comparing against the base model.

### AI security and safety

- **Prompt injection and tool misuse** ★ (core): Direct and indirect injection, Treating model output as untrusted, Limiting tool power, Human approval for risky actions.
- **OWASP Top 10 for LLM applications** (advanced): Prompt injection and data disclosure, Excessive agency, Supply chain and poisoning, Unbounded consumption, Vector weaknesses and output handling. *Uses the 2026 list.*
- **Privacy and rules** (advanced): Personal data in prompts and logs, Data retention and region, Model provider terms, Rules such as the EU AI Act.

### Python for AI work

- **Python for Java developers** ★ (foundation): Types and type hints, Lists, dicts and comprehensions, Classes and dataclasses, Exceptions and context managers.
- **Projects and tooling** (core): Virtual environments, Dependencies with uv or pip, Testing with pytest, Formatting and linting.
- **Async and APIs in Python** (core): async and await, HTTP clients, FastAPI, Pydantic validation.
- **Working with data** ★ (core): Reading CSV and JSON, pandas basics, Cleaning messy input, Notebooks.
- **Python beyond the basics** ★ (core): Generators and iterators, Decorators, Mutability and default arguments, Typing and protocols, Profiling slow code.
- **NumPy and vectorised code** (core): Array shapes and dtypes, Vectorising loops, Broadcasting rules, Views compared with copies.
- **Threads, processes, asyncio and the GIL** ★ (advanced): What the GIL limits, Threads, processes and asyncio, Task groups and cancellation, Free-threaded Python.
- **What Python 3.14 and 3.15 added** (advanced): Template strings and deferred annotations, Lazy imports, frozendict and sentinel, UTF-8 as the default encoding.

### AI system design

- **Design a support or document assistant** ★ (advanced): Data flow and trust boundaries, Retrieval and permissions, Handoff to a person, Evals before launch, Cost estimate.
- **Design an agent that acts** (expert): Tools and approvals, State and recovery, Observability, Limits on damage.
- **Design a shared model platform** (expert): Gateway and quotas, Prompt and model registry, Central logging and evals.

### Maths you actually need

Aim to explain each idea with a small example and compute it in NumPy. Proofs are rarely asked of engineers.

- **Vectors and matrices** (foundation): Dot products and norms, Matrix multiplication and shapes, Broadcasting, Projections and similarity.
- **Probability and statistics** (foundation): Distributions, mean and variance, Conditional probability and Bayes, Sampling and confidence intervals, Telling a real improvement from noise.
- **Gradients and optimisation** (core): Derivatives and the chain rule, Gradient descent and learning rate, Softmax and cross-entropy, Why gradients vanish or explode.

### Machine learning fundamentals

- **From a question to a trained model** ★ (core): Framing the problem and the baseline, Training, validation and test sets, Data leakage, Cross-validation.
- **Classic models worth knowing** (core): Linear and logistic regression, Decision trees and gradient boosting, Nearest neighbours, Clustering, When a small model beats an LLM.
- **Overfitting and regularisation** ★ (core): Bias and variance, Regularisation and dropout, Early stopping, Learning curves.
- **Choosing and reading metrics** ★ (core): Precision, recall and F1, ROC and precision-recall curves, Class imbalance, Offline metrics compared with product results.

### PyTorch and training loops

- **Tensors and autograd** ★ (core): Shapes, dtypes and devices, Indexing, views and einsum, How autograd builds a graph, Detaching and no_grad.
- **Writing a training loop** ★ (core): nn.Module and parameters, Loss, backward and optimiser step, AdamW and learning-rate schedules, Saving and resuming checkpoints.
- **Datasets and data loading** (core): Dataset and DataLoader, Batching and padding, Shuffling and seeds, Finding an input bottleneck.
- **Faster and cheaper training on one GPU** (advanced): Mixed precision, torch.compile, Gradient accumulation, Gradient checkpointing, Profiling a step.
- **Debugging a model that does not learn** (advanced): Overfit one batch first, Loss that is flat or not a number, Checking shapes and labels, Logging runs so they can be compared.

### Transformers from the inside

- **Tokenizers and BPE** ★ (advanced): How byte-pair encoding is trained, Special tokens, Where tokenizers cause bugs, Building a small one yourself.
- **Attention and the transformer block** ★ (advanced): Queries, keys and values, Causal masking and multiple heads, Position information such as RoPE, Residuals, normalisation and the feed-forward layer, Cost of attention as context grows.
- **Decoding and sampling** ★ (advanced): Greedy and beam search, Temperature, top-k and top-p, Constrained and structured decoding, Why the same prompt gives different answers.
- **Hugging Face libraries** (core): Loading models and tokenizers, Model cards and licences, Datasets library, What changed in Transformers v5.
- **Newer architecture ideas** (expert): Mixture of experts, Efficient attention variants, Long context techniques, Multimodal inputs.

### Training and evaluation data

- **Collecting and cleaning data** (core): Sources, licences and consent, Filtering and deduplication, Removing personal data, Looking at samples by hand.
- **Instruction data and chat templates** (core): Message roles and templates, Matching the template of the base model, Masking what the loss should ignore, Tool-call examples.
- **Splits, leakage and labelling** ★ (advanced): Keeping test data out of training, Splitting by user or by time, Writing labelling guidelines, Measuring agreement between labellers.
- **Synthetic data** (advanced): Generating examples with a model, Filtering generated data, Keeping variety, Checking licence terms of the generator.

### Training at scale

- **GPU memory and compute arithmetic** ★ (advanced): Memory for weights, gradients and optimiser, Activations and batch size, Estimating training time and cost, Reading utilisation.
- **Data parallel and sharded training** (expert): DistributedDataParallel, FSDP2, Model and pipeline parallelism, Failures and restarts.
- **Pretraining and scaling laws** (expert): What pretraining optimises, Scaling laws, Data mixture, Watching loss and evals during a long run.

### Fine-tuning in practice

- **Supervised fine-tuning** ★ (advanced): SFTTrainer and its settings, Choosing the base model, Watching validation loss and samples, Comparing with a prompted baseline.
- **LoRA, QLoRA and adapters** ★ (advanced): Why low-rank updates save memory, Rank, alpha and target modules, Quantised base with adapters, Merging and serving adapters.
- **Preference tuning with DPO** (expert): Preference pairs, DPO compared with RLHF, Over-refusal and style drift, Evaluating before and after.
- **Reinforcement learning with rewards** (expert): Reward models and verifiable rewards, GRPO, Reward hacking, When it is worth the cost.
- **Distilling a smaller model** (expert): Teacher outputs as training data, Checking provider terms, Measuring what was lost.

### Inference optimisation

- **KV cache and batching** ★ (advanced): What the KV cache stores, Prefill compared with decode, Continuous batching, Time to first token and throughput.
- **Quantization** ★ (advanced): Precision formats from fp16 to 4-bit, Weights and activations, GGUF, GPTQ and AWQ, Measuring quality loss, Quantised KV cache.
- **Inference servers and local runtimes** (advanced): vLLM, llama.cpp and Ollama, Serving an OpenAI compatible API, Speculative decoding, Load testing with real prompt lengths.

### Shipping and running models

- **Experiments, versions and reproducibility** (core): Experiment tracking, Versioning data, code and weights, Model registry, Seeds and environment files.
- **Putting a model behind an API** (core): FastAPI service, Streaming responses, Containers with GPU access, Health checks and timeouts.
- **Watching models after release** (advanced): Input and output drift, Quality sampling and user feedback, Canary releases and rollback, Retraining triggers.

### AI coding practice

Write each one in plain Python or PyTorch from an empty file, then test it against a library version.

- **Maths and data exercises** ★ (core): Softmax and cross-entropy in NumPy (easy), Cosine similarity search (easy), Logistic regression with gradient descent (medium), k-means clustering (medium), Precision and recall from predictions (easy).
- **Transformer building blocks** ★ (advanced): Byte-pair encoding tokenizer (medium), Batched multi-head attention with a causal mask (hard), Generation with a KV cache (hard), Top-k and top-p sampling (medium), A LoRA layer (medium).
- **Application exercises** (advanced): Retrieval and answer pipeline without a framework (medium), Agent loop with two tools (medium), Retry, timeout and rate-limit wrapper for a model call (easy), Eval script with a fixed test set (medium).

## Forward deployed engineering

### Your FDE plan

The weeks and days are a suggestion. Move faster where you already have the skill.

- **A 90 day skill plan** ★ (foundation): Days 1 to 30: Python, SQL, APIs and one cloud, Days 31 to 60: model calls, RAG, agents and evals, Days 61 to 90: ship one end to end project, Write up what you built and measured.
- **A six week interview plan** ★ (foundation): Week 1: project stories and why this role, Week 2: practical Python and SQL, Week 3: enterprise system design, Week 4: timed case rounds out loud, Week 5: customer role plays and behavioural stories, Week 6: two full mock loops.
- **A project that shows the job** ★ (core): A real messy data source, A working assistant or pipeline, An evaluation with numbers, A short demo and a written handover.

### The role

- **What a forward deployed engineer does** ★ (foundation): Working inside a customer's problem, Owning from scoping to production, Compared with software, solutions and consulting roles, Feeding lessons back to the product.
- **Reading job descriptions** (foundation): AI labs, Data platform companies, Enterprise software teams, Travel and on-site expectations.

### Discovery and scoping

- **Customer discovery** ★ (core): Questions about users, data and constraints, Finding the real problem, Mapping stakeholders, Agreeing what success means.
- **Scoping and planning** ★ (advanced): Thin end to end first version, Cutting scope with reasons, Risks and unknowns, A 90 day delivery plan.
- **Measuring value** (advanced): Baseline before building, Business and quality metrics, Reporting progress honestly.
- **Saying no or not yet** (advanced): Requests that break policy or security, Offering another route, Escalating early.

### Decomposition and case rounds

- **Breaking down a vague problem** ★ (core): Clarify before solving, Split into parts that do not overlap, Pick the first thing to test, Summarise and check with the listener.
- **Practice cases** ★ (advanced): Cut emergency response times in a city, Merge fraud checks from two acquired systems, Plan an assistant for a regulated company, Forecast stock for a retailer, Route support tickets for a large product.

### Prototype and integrate

- **Building a prototype fast** ★ (core): One path that works end to end, Fake what can wait, Demo early, Know what must change before production.
- **Connecting to customer systems** ★ (advanced): REST APIs and webhooks, Single sign-on and OAuth, Rate limits, retries and backoff, Files, queues and databases.
- **Messy data** ★ (advanced): Parsing broken CSV files, Matching records across systems, SQL on business data, Data quality checks.
- **Data pipelines** (advanced): Batch and streaming, Scheduling and backfills, Failures and reruns, Lineage.
- **Debugging code you did not write** ★ (core): Reading entry points and tests, Reproducing the fault, Narrowing with logs, A small safe fix.

### Deploy in the customer's environment

- **Where software has to run** (advanced): Customer cloud accounts and private networks, On premises and air gapped, Containers and Kubernetes, Proxies and firewalls.
- **Passing security review** (advanced): Data flow diagrams, Access control and audit logs, Secrets handling, Compliance questions.
- **Handover and support** (advanced): Runbooks, Monitoring and alerts, Training the customer team, Incidents after launch.

### Communication

- **Explaining to non-engineers** ★ (core): Plain words and one diagram, Trade-offs with options, What the model can get wrong.
- **Hard conversations** ★ (advanced): A slipped date, An unhappy sponsor, Blocked access to data, A request you should refuse.
- **Writing and demos** (core): Weekly status updates, Short proposals, Demos that show the user's own data.

### FDE interview rounds

- **What the loop usually looks like** ★ (foundation): Recruiter and hiring manager screens, Project deep dive, Coding, design and case rounds, Customer simulation, Take-home at some companies.
- **Practical coding tasks** ★ (core): Rate limiter, Retry with backoff, CSV parsing with bad rows, Streaming consumer with back pressure, A small document question answering pipeline.
- **Enterprise design prompts** ★ (advanced): Private RAG under compliance rules, Ingesting several data sources, Single sign-on and cloud deployment, Tracing and reducing model latency.
- **Customer role play** ★ (advanced): Listen and restate, Ask before answering, Offer options with costs, Agree the next step.

## Computer foundations

### Operating systems

- **Processes and threads** ★ (foundation): Process compared with thread, Context switching, Scheduling, Blocking and non-blocking calls.
- **Memory** (core): Stack and heap, Virtual memory and paging, Caches.
- **Synchronisation and I/O** (core): Locks, semaphores and deadlock, Files and descriptors, Event loops.

### Networking

- **How data travels** ★ (foundation): IP addresses and ports, TCP compared with UDP, DNS, NAT and firewalls.
- **What happens when you open a URL** ★ (core): DNS lookup, TCP and TLS handshakes, HTTP request and response, Proxies, caches and load balancers.
- **Debugging network problems** (advanced): ping, dig and traceroute, Reading a timeout, Connection resets, Certificates that fail.

### Operating systems in depth

- **CPU scheduling** (core): Turnaround and response time, Round robin and priorities, Multi-level feedback queues, Scheduling on several cores.
- **Synchronisation problems** ★ (core): Race conditions and critical sections, Mutex, semaphore and condition variable, Producer and consumer, Readers and writers, The four conditions for deadlock.
- **Virtual memory in detail** (advanced): Address translation and page tables, The TLB, Page faults and swapping, Page replacement, Thrashing.
- **Files, disks and I/O** (advanced): Inodes and directories, Buffered writes and fsync, Journaling, Blocking, non-blocking and asynchronous I/O.

### Networks in depth

- **How TCP behaves** (core): Three-way handshake and closing, Acknowledgements and retransmission, Flow and congestion control, TIME_WAIT and connection pools.
- **TLS and certificates** (core): Symmetric and public key encryption, The handshake, Certificate chains, Mutual TLS.
- **HTTP/1.1, HTTP/2 and HTTP/3** (core): Keep-alive and head-of-line blocking, Multiplexing in HTTP/2, HTTP/3 over QUIC, WebSockets and gRPC on top.

### Language and machine concepts

Asked in any language. Answer with the one you code in.

- **Caches and the memory hierarchy** (core): Registers, caches, memory and disk, Locality, Why arrays beat linked lists in practice, Rough latency numbers.
- **How code runs** (foundation): Compilers, interpreters and JIT, Static and dynamic typing, Stack frames and recursion limits, Garbage collection compared with manual memory.
- **Numbers and text in memory** (foundation): Binary, hex and two's complement, Integer overflow, Floating point error, Unicode and UTF-8.
- **Object-oriented concepts in any language** ★ (foundation): Encapsulation and abstraction, Inheritance and polymorphism, Interfaces and abstract types, Composition over inheritance.

## Frontend

### Web basics

- **HTML and CSS** (foundation): Semantic HTML, Forms, Box model, Flexbox and grid, Responsive design.
- **JavaScript core** ★ (foundation): Values and types, Closures, this and prototypes, Modules, Array and object methods.
- **Asynchronous JavaScript** ★ (core): Event loop, Promises, async and await, fetch and aborting.
- **The browser** (core): The DOM and events, Storage, Rendering and reflow, CORS, Developer tools.
- **TypeScript** (core): Types and interfaces, Unions and narrowing, Generics, Compiler settings.

### HTML and forms

- **Semantic HTML and document structure** ★ (foundation): Landmarks and headings, Lists, tables and buttons versus links, Block and inline content, What the browser gives you for free.
- **Forms and validation** (core): Labels and input types, Built-in constraint validation, Autocomplete attributes, Showing errors people can act on, Submitting with and without JavaScript.
- **Images, video and responsive media** (core): srcset and sizes, Modern image formats, Lazy loading, Captions and alternative text.
- **Metadata, sharing cards and search engines** (core): Title, description and canonical address, Open Graph tags, Structured data, robots.txt and sitemaps.
- **Native dialogs, popovers and disclosure** (advanced): The dialog element, The popover attribute, details and summary, When a custom widget is worth it.

### CSS and layout

- **Cascade, specificity and layers** ★ (core): How conflicting rules are resolved, Specificity and why to keep it low, Cascade layers, Inheritance, initial and unset.
- **Flexbox and grid layout** ★ (core): Box sizing and margin collapse, Flexbox alignment and growth, Grid tracks and areas, Subgrid, Centring and common layouts.
- **Positioning and stacking** ★ (core): Relative, absolute, fixed and sticky, Stacking contexts and z-index, Overflow and scrolling, Anchor positioning.
- **Responsive design** (core): Media queries, Container queries, Fluid type and spacing with clamp, Units such as rem, ch and dynamic viewport units, Touch targets on phones.
- **Modern CSS selectors and features** (advanced): The has selector, Native nesting, Scoped styles with @scope, Style container queries, Checking support with Baseline.
- **Transitions and animation** (advanced): Transitions and keyframes, Animating only transform and opacity, View transitions, Respecting reduced motion.
- **Organising styles and theming** (advanced): Custom properties and design tokens, Light and dark themes, CSS modules and scoped styles, Utility classes with Tailwind CSS 4, Naming that survives a large codebase.

### JavaScript in depth

- **Scope, hoisting and closures** ★ (core): var, let, const and the temporal dead zone, Lexical scope, Closures in loops and handlers, Module scope.
- **this, prototypes and classes** ★ (core): How this is bound, call, apply and bind, Arrow functions compared with functions, Prototype chain, Classes and private fields.
- **Types, equality and coercion** (core): Primitive and reference values, Loose and strict equality, Truthy and falsy values, Shallow and deep copies, JSON edge cases.
- **Event loop, tasks and microtasks** ★ (advanced): Call stack and queues, Ordering of timers and promises, Rendering between tasks, Breaking up long tasks.
- **Promises and async patterns** ★ (advanced): all, allSettled, race and any, Error handling with await, Cancelling with AbortController, Limiting concurrency, Retry with backoff.
- **Iterators, generators and modules** (advanced): Iterables and generators, Async iteration, ES modules compared with CommonJS, Dynamic import.
- **Memory and leaks** (advanced): How garbage collection decides what to free, Leaks from listeners, timers and caches, WeakMap and WeakRef, Finding leaks in DevTools.
- **Newer language features** (advanced): Array.fromAsync and Iterator.concat, Error.isError and Math.sumPrecise, Set methods and object grouping, Temporal for dates and times.

### Browser APIs and networking

- **DOM and events** ★ (core): Finding, creating and updating elements, Capture, target and bubble phases, Event delegation, Passive listeners and removing them.
- **How a page is rendered** ★ (core): From HTML and CSS to pixels, Render-blocking scripts and styles, Layout, paint and compositing, What forces a reflow.
- **Cookies and browser storage** (core): Cookie attributes, localStorage and sessionStorage, IndexedDB, Quotas and clearing.
- **Fetching data from the browser** (core): fetch, status codes and errors, Cancelling and timeouts, Caching headers and revalidation, Uploading files, Reading a streamed response.
- **Live updates** (advanced): Polling and long polling, Server-sent events, WebSockets, Reconnecting and ordering.
- **Observers and workers** (advanced): IntersectionObserver, ResizeObserver and MutationObserver, Web workers, Service workers and offline caching.
- **History, routing and the Navigation API** (advanced): URL and query parameters, History API, Navigation API, Restoring scroll and focus.

### TypeScript in depth

- **The type system** ★ (core): Structural typing, Discriminated unions, unknown, never and any, Type guards, Exhaustive checks.
- **Generics and utility types** (advanced): Constraints and inference, Partial, Pick, Omit and Record, Mapped and conditional types, Template literal types, The satisfies operator.
- **Project setup and TypeScript 7** (advanced): Strict mode, now the default, Module and target settings, Options removed in TypeScript 7, The native compiler, Checking API data at runtime.

### React and Angular

- **React** ★ (core): Components and props, State and effects, Lists and keys, Forms, Data fetching.
- **React in a real app** (advanced): Routing, Shared state, Memoization, Server rendering with Next.js, Error boundaries.
- **Angular** (core): Components and templates, Services and injection, Signals, Routing, RxJS basics.
- **Speed, access and tests** (advanced): Core web vitals, Accessibility basics, Component and end-to-end tests, Bundle size.
- **Frontend system design** (expert): Component design, Caching data on the client, Large lists, Offline and retries.

### React in depth

- **Rendering and reconciliation** ★ (advanced): When a component renders again, Reconciliation and keys, Batching, Render and commit phases.
- **Hooks and effects done right** ★ (advanced): Rules of hooks, When you do not need an effect, Stale closures and cleanup, Refs, Writing custom hooks.
- **Component patterns** (advanced): Composition over configuration, Controlled and uncontrolled components, Context and its re-render cost, Compound and headless components.
- **Transitions and Suspense** (advanced): useTransition and useDeferredValue, Suspense boundaries, Lazy loading components, Error boundaries around Suspense.
- **Actions and forms in React 19** (advanced): Actions and useActionState, useOptimistic, useFormStatus, Reading promises and context with use.
- **Memoization and the React Compiler** (advanced): memo, useMemo and useCallback, What the React Compiler does for you, Profiling before optimising.
- **What React 19.2 and 19.3 added** (expert): The Activity component, useEffectEvent, ViewTransition, Fragment refs.

### State and data on the client

- **Choosing where state lives** ★ (core): Local, shared and server state, State in the URL, Derived state, Lifting state and when to stop.
- **Server data and caching** (advanced): A query library such as TanStack Query, Stale time and invalidation, Pagination and infinite lists, Optimistic updates and rollback, Race conditions between requests.
- **Client state libraries** (advanced): Redux Toolkit, A small store such as Zustand, Selectors and re-renders, When no library is needed.
- **Sign-in and sessions on the client** (advanced): Sessions compared with tokens, HttpOnly cookies, OAuth with PKCE, Protecting routes is not protecting data.

### Server rendering and Next.js

- **Where and when a page is built** ★ (advanced): Client-side rendering, Server-side rendering and streaming, Static generation and revalidation, Hydration and its cost.
- **Next.js App Router** (advanced): Layouts and nested routes, Server and client components, Server functions and mutations, Loading and error states, Turbopack, the default bundler.
- **Caching in Next.js** (expert): Cache Components and use cache, Revalidating by time and by tag, What runs at build time, Keeping private data out of shared caches.
- **React Server Components** (expert): What may cross the server boundary, Treating server functions as public endpoints, Patching framework security releases quickly.

### Accessibility

- **Accessibility basics** ★ (core): Keyboard access and focus order, Accessible names and labels, Colour contrast, Text alternatives, Zoom and reflow.
- **ARIA and focus management** (advanced): Prefer a native element over ARIA, Roles, states and live regions, Trapping and returning focus in dialogs, ARIA authoring patterns for tabs and menus.
- **WCAG 2.2 and testing** (advanced): Levels A, AA and AAA, Target size and focus not hidden, Automated checks and their limits, Testing with a screen reader.

### Web performance

- **Core Web Vitals** ★ (core): Largest Contentful Paint, Interaction to Next Paint, Cumulative Layout Shift, Lab data compared with field data.
- **Faster loading** ★ (advanced): Code splitting and lazy loading, Preload, preconnect and priorities, Images and web fonts, Compression and CDN caching, Third-party scripts.
- **Smooth interaction** (advanced): Long tasks and yielding, Debounce and throttle, List virtualisation, Moving work to a worker.
- **Measuring and keeping it fast** (advanced): DevTools performance panel, Lighthouse, Real user monitoring, Bundle analysis and budgets.

### Frontend testing

- **Unit and component tests** (core): Vitest or Jest, Testing Library queries, Testing behaviour, not internals, Mocking the network.
- **End-to-end tests** (advanced): Playwright, Stable locators and waiting, Keeping tests independent, Running in CI.
- **Visual and accessibility checks** (advanced): Screenshot comparison, Automated accessibility rules, Component workshops such as Storybook.

### Build tools and delivery

- **Node.js and packages** (core): npm or pnpm, Lock files and version ranges, Scripts, Choosing an LTS version.
- **Bundling with Vite** (advanced): Dev server and production build, Rolldown, the bundler in Vite 8, Tree shaking and code splitting, Source maps, Environment variables that end up in the bundle.
- **Linting, formatting and CI** (core): ESLint, A formatter such as Prettier or Biome, Type checking in CI, Preview deployments.
- **Shipping and watching a frontend** (advanced): Static hosting compared with a server, Cache busting, Error reporting with source maps, Feature flags and rollback.

### Browser security

- **Cross-site scripting** ★ (core): Stored, reflected and DOM-based attacks, Output encoding, Dangerous sinks such as innerHTML, Sanitising user HTML.
- **CSRF, CORS and same origin** ★ (core): Same-origin policy, What CORS does and does not protect, CSRF tokens, SameSite cookies.
- **CSP, headers and dependencies** (advanced): Content Security Policy, Trusted Types, Clickjacking and frame protection, Secrets never belong in frontend code, npm supply chain risks.

### Frontend system design

- **Answering a frontend design question** ★ (advanced): Requirements and scope, Architecture and data flow, Data model, Interfaces between client and server, Optimisation and deep dives.
- **Design a UI component** ★ (advanced): Autocomplete, Data table with sorting and paging, Modal and dropdown menu, Image carousel, Date picker.
- **Design an application** ★ (expert): News feed, Chat, Shared document editor, Video streaming, Online shop and checkout.
- **Design systems and large codebases** (expert): Component library and tokens, Versioning shared components, Monorepo and module boundaries, Micro frontends and their cost, Translation and right-to-left layouts.

### Machine coding practice

Build each one from an empty file with a timer, then handle keyboard use, loading and errors.

- **JavaScript utilities** ★ (core): debounce (medium), throttle (medium), curry (medium), deepClone (medium), flatten (easy), EventEmitter (medium), Promise.all from scratch (medium), memoize (easy), classnames (easy), Run tasks with a concurrency limit (hard).
- **Build a widget** ★ (core): Counter and stopwatch (easy), Todo list with filters (easy), Tabs and accordion (easy), Star rating (easy), Paginated table (medium), Autocomplete with debounced search (medium), Infinite scrolling list (medium).
- **Longer machine coding rounds** (advanced): Nested comments (medium), File explorer tree (medium), Tic-tac-toe and memory game (medium), Kanban board with drag and drop (hard), Multi-step form with validation (medium).

## Interviews and lead skills

### Interviews and job switch

- **Resume and profiles** (foundation): Results over duties, One page where possible, Projects that show the target role, LinkedIn and GitHub.
- **Behavioural stories** ★ (core): A conflict, A failure, Something you led, A hard bug, Situation, action and result.
- **Talking about your projects** ★ (core): Your part clearly, Design choices and trade-offs, Numbers you can defend, What you would change.
- **Running the job search** (core): Target list, Referrals, Tracking applications, Mock interviews, Comparing offers.
- **Returning after a break** (foundation): Explaining the gap briefly, A small recent project, What changed since you left, Returnship programmes.

### Lead skills

- **Leading technical work** (advanced): Breaking work down, Estimating, Managing risk, Unblocking others.
- **Code review and mentoring** (advanced): Kind and specific comments, Teaching by pairing, Feedback conversations.
- **Working with stakeholders** (expert): Trade-offs in plain words, Saying no with options, Status updates, Written proposals.
- **Owning architecture** (expert): Direction and standards, Paying down debt, Build or buy, Cost awareness.

### Software engineer interview rounds

Formats differ by company and change often. Ask the recruiter what each round allows.

- **What the interview loop looks like** ★ (foundation): Online assessment, Phone or video screen, Coding, design and behavioural rounds, Picking one language and knowing it well.
- **The live coding round** ★ (foundation): Clarify inputs and edge cases, Say the plan before typing, State time and space cost, Test by hand with an example.
- **Debugging and code-reading rounds** (core): Reading unfamiliar code aloud, Reproducing before fixing, Narrowing the cause, Explaining the fix and its test.
- **Coding rounds with an AI assistant** (core): Checking whether AI is allowed in each round, Asking for small, testable steps, Reviewing what it wrote before running it, Explaining every line you keep.
- **Behavioural rounds and company principles** ★ (core): Reading the company's stated principles, One story that shows ownership, Answering follow-up questions with specifics, Questions to ask the interviewer.
