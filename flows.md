# Flows of interaction

## Change total clicks

```mermaid
flowchart
  subgraph change total clicks
    game[[Game]]
    
    game == Pill ==> counter

    counter -. updated total click counter .-> clickUpdated
    
    counter{increment total click counter}

    clickUpdated[[Total click counter updated]]
  end

```

## Purchase an upgrade

```mermaid
flowchart
  subgraph purchase an upgrade
    game[[Game]]
    
    game == Upgrade ==> counter

    counter -. updated clicking power .-> clickUpdated
    
    counter{apply upgrade}

    clickUpdated[[clicking power updated]]
  end

```