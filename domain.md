# Domain model

```mermaid
classDiagram
  class Game {
      -List~Upgrade~ upgrades
      -List~Listener~ listeners
      -int timesClicked
      -int clickingPower
      +applyUpgrade(string name) void
      +updateTimesClicked() void
      +getTimesClicked() int
      +getClickingPower() int
  }
  
  note for Game "Class invariants:  <ul>
    <li> clickingPower > 0
    <li> timesClicked >= 0
    <li> loop: no Upgrades are null in a list of upgrades
    </ul>"

    class Dexterous{
        -int power
        -string name
        +getPower() int
        +getName() string
    }

    class StrongFingers{
        -int power
        -string name
        +getPower() int
        +getName() string
    }

    note for Dexterous "Class invariants:  <ul>
    <li> power > 0
    </ul>"

    note for StrongFingers "Class invariants:  <ul>
    <li> power > 0
    </ul>"

    class Upgrade {
        <<Interface>>
        +getPower() int
        +getName() string
    }

    Game --* StrongFingers
    Game --* Dexterous

    StrongFingers ..|> Upgrade
    Dexterous ..|> Upgrade

```

Changes: Added getter functions to Game class.
Added a name property to upgrades in order to distinguish between them.